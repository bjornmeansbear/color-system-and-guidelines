#!/usr/bin/env python3
"""Lint rendered pages against the rules: RULES.md here for color and type,
wjerk-notes public/ for the rest.

Loads each page in headless Chromium three times (phone width, desktop
width, dark mode) and tests what a script can test: contrast, markup,
structure, focus. Pages built as rooms (a picked set on <html>) also get
the candidate Rooms and Dates checks. The checks live in lint.js; this
file drives the browser and writes the report.

    lint.py <url> [<url> ...]     pages on the web
    lint.py <folder>              serve a built site, lint every .html in it
    lint.py page.html             one file
    --floor 4.5                   contrast floor (default 5:1 for all text, ruled 2026-12-08)
    --candidates                  run the candidate checks on every page
    --strict                      candidate checks fail instead of warn
    --json                        findings as JSON

Needs Playwright: `pip install playwright && playwright install chromium`.
CHROMIUM=/path/to/chrome uses a browser you already have.

Exit status is 1 when a ruled check fails or a page won't load. What a
script can't judge stays on the human list: the new-project checklist in wjerk-notes
(public/checklist.md), "Before shipping".
"""

import argparse
import functools
import http.server
import json
import os
import socketserver
import sys
import threading
from pathlib import Path

JS = (Path(__file__).resolve().parent / "lint.js").read_text()

CONTRAST = "Contrast: high-contrast pairs only, always verified"
ROOMS = "wjerk-notes public/interfaces.md: Rooms: one shell, many rooms"
DATES = "wjerk-notes public/interfaces.md: Dates and places"

# check -> (status, rule, RULES.md section, fix)
# ruled: fails the run. candidate: warns (fails with --strict). eye: a person looks.
RULES = {
    "contrast-aa": ("ruled", "Text fails WCAG AA", CONTRAST,
                    "Darken the text or lighten the ground. `contrast.py find <ground>` lists tokens that pass."),
    "contrast-floor": ("ruled", "Text passes AA, misses the 5:1 floor", CONTRAST + " (5:1 for all text, 2026-12-08)",
                       "Move one step darker or lighter. `contrast.py find <ground>` lists tokens that pass."),
    "placeholder": ("ruled", "Placeholder text too pale", CONTRAST + " (placeholder)",
                    "Set ::placeholder to the ink at 70% opacity."),
    "focus": ("ruled", "Focus can't be seen", CONTRAST + " (focus)",
              "Remove outline: none so the browser ring shows, or draw your own on :focus-visible (2px+, 3:1+)."),
    "focus-weak": ("ruled", "Focus ring too thin or too pale", CONTRAST + " (focus)",
                   "2px or thicker, in the accent, 3:1 or better against the ground."),
    "lang": ("ruled", "No language on the page", "wjerk-notes public/how-to-decide.md: Auditing: one card per finding (WCAG 3.1.1)",
             'Add lang="en" (or the page\'s language) to <html>. Hyphenation needs it too.'),
    "viewport": ("ruled", "No viewport tag", "wjerk-notes public/interfaces.md: Layout: mobile-first, the browser's own flexibility",
                 'Add <meta name="viewport" content="width=device-width, initial-scale=1">.'),
    "zoom-locked": ("ruled", "Zoom is locked", "wjerk-notes public/interfaces.md: Viewer settings: theirs to set, always honored",
                    "Drop user-scalable=no and maximum-scale. Zoom belongs to the reader."),
    "alt": ("ruled", "Image with no text alternative", "wjerk-notes public/how-to-decide.md: Auditing: one card per finding (WCAG 1.1.1)",
            'Add alt that says what the picture shows, or alt="" for decoration. '
            "A photo that means something goes in <img>, not a CSS background."),
    "skip-link": ("ruled", "No skip link", "wjerk-notes public/how-to-decide.md: Auditing: one card per finding (WCAG 2.4.1)",
                  'First link on the page: <a href="#main">Skip to content</a>. Give <main> id="main".'),
    "aria-current": ("ruled", "Current page not marked", "wjerk-notes public/interfaces.md: Navigation: one bar, grouped",
                     'Add aria-current="page" to this page\'s link. Show it by weight and a 3px underline, '
                     "not color alone."),
    "target": ("ruled", "Nav link under 44px tall on a phone", "wjerk-notes public/interfaces.md: Navigation: one bar, grouped",
               "Give nav links 44px of height with padding, not a bigger font."),
    "disabled": ("ruled", "Disabled button", "wjerk-notes public/interfaces.md: States and errors: never by color alone",
                 'Don\'t disable; explain. Use aria-disabled="true", a dashed border, and a line saying why.'),
    "radius": ("ruled", "Rounded corners on chrome", "wjerk-notes public/interfaces.md: Structure: rules, not chrome",
               "Square it. Structure comes from 1–2px borders and whitespace."),
    "gradient": ("ruled", "Gradient on chrome", "wjerk-notes public/interfaces.md: Structure: rules, not chrome",
                 "Use a solid fill."),
    "tel": ("ruled", "Phone number isn't a link", "wjerk-notes public/interfaces.md: Phone numbers: tap to call",
            'Wrap it: <a href="tel:+16125551234">(612) 555-1234</a>, so a phone can dial it.'),
    "on-image": ("eye", "Text on an image or gradient", "wjerk-notes public/interfaces.md: Images",
                 "A script can't measure this. Check it by eye, or move the text off the picture."),
    "focus-untested": ("eye", "Focus not tested", CONTRAST + " (focus)",
                       "Tab through the page by hand and watch for the ring."),
    "body-1830": ("candidate", "Body text isn't 18/30", ROOMS + " (body leading)",
                  "Body paragraphs in <main>: --text-md on --leading-lg."),
    "measure": ("candidate", "Line length outside 60–70", ROOMS + " (reading measure)",
                "Set max-inline-size: 65ch on the prose block, then count again."),
    "hyphens": ("candidate", "Hyphenation outside body text", ROOMS + " (hyphenation)",
                "hyphens: auto on body paragraphs in <main>, nowhere else."),
    "families": ("candidate", "More than three typefaces", ROOMS + " (one loud face, one quiet face)",
                 "One display face, one text face, a mono for code only."),
    "time": ("candidate", "Date isn't machine-readable", DATES,
             '<time datetime="2026-12">December 02026</time>. ISO in the attribute.'),
    "five-digit": ("candidate", "Four-digit years in text", DATES,
                   "Years a person reads get five digits: 02026. Attributes stay ISO."),
    "dateline-dot": ("candidate", "Dateline dot spaced wrong", DATES,
                     "December 02026&nbsp;· Baltimore: a no-break space before the dot, a space after."),
}

PASSES = [
    ("phone", {"width": 390, "height": 844}, "light"),
    ("desktop", {"width": 1280, "height": 900}, "light"),
    ("dark", {"width": 1280, "height": 900}, "dark"),
]


def serve(folder):
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    httpd = socketserver.TCPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(folder)))
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return f"http://127.0.0.1:{httpd.server_address[1]}/"


def to_urls(targets):
    urls = []
    for t in targets:
        path = Path(t)
        if path.is_dir():
            base, root = serve(path.resolve()), path.resolve()
            urls += [base + p.relative_to(root).as_posix() for p in sorted(root.rglob("*.html"))
                     if "node_modules" not in p.parts]
        elif path.is_file():
            urls.append(serve(path.resolve().parent) + path.name)
        elif "://" in t:
            urls.append(t)
        elif t.endswith((".html", ".htm")) or t.startswith((".", "/")):
            sys.exit(f"no such file: {t}")
        else:
            urls.append("https://" + t)
    return urls


def lint(urls, opts):
    from playwright.sync_api import sync_playwright

    results = []
    with sync_playwright() as p:
        exe = os.environ.get("CHROMIUM")
        browser = p.chromium.launch(**({"executable_path": exe} if exe else {}))
        for url in urls:
            seen, res = {}, {"url": url, "title": "", "findings": [], "error": None}
            for name, viewport, scheme in PASSES:
                ctx = browser.new_context(viewport=viewport, color_scheme=scheme)
                page = ctx.new_page()
                try:
                    page.goto(url, wait_until="networkidle", timeout=45000)
                    r = page.evaluate(JS, opts)
                except Exception as e:  # report it and move on
                    res["error"] = str(e).splitlines()[0]
                    ctx.close()
                    break
                res["title"] = r["title"]
                for f in r["findings"]:
                    key = (f["check"], f["el"], f["measured"])
                    if key in seen:
                        seen[key]["passes"].append(name)
                        continue
                    f["passes"] = [name]
                    seen[key] = f
                    res["findings"].append(f)
                ctx.close()
            results.append(res)
        browser.close()
    return results


def severity(f, strict):
    status = RULES[f["check"]][0]
    if status == "eye":
        return "EYE"
    if status == "ruled" and not (f.get("extra") or {}).get("soft"):
        return "FAIL"
    return "FAIL" if strict else "warn"


def report(results, strict):
    fails = 0
    order = {"FAIL": 0, "warn": 1, "EYE": 2}
    for res in results:
        print(f"\n{res['url']}" + (f"  ({res['title']})" if res["title"] else ""))
        if res["error"]:
            print(f"  could not load: {res['error']}")
            fails += 1
            continue
        groups = {}
        for f in res["findings"]:
            groups.setdefault(f["check"], []).append(f)
        if not groups:
            print("  clean")
        for check, fs in sorted(groups.items(), key=lambda kv: (order[severity(kv[1][0], strict)], list(RULES).index(kv[0]))):
            status, rule, where, fix = RULES[check]
            sev = severity(fs[0], strict)
            fails += sev == "FAIL"
            tag = " (candidate)" if status == "candidate" else ""
            src = where if where.endswith(".md") or ".md:" in where else "RULES.md: " + where
            print(f"\n  {sev:<4}  {rule}{tag}\n        {src}")
            if check.startswith("contrast"):
                fs = sorted(fs, key=lambda f: float(f["measured"].split(":")[0]))
            for f in fs[:12]:
                x = f.get("extra") or {}
                passes = "" if len(f["passes"]) == len(PASSES) else f"  [{', '.join(f['passes'])}]"
                if "need" in x:
                    n = f" ×{x['count']}" if x.get("count", 1) > 1 else ""
                    large = " large" if x.get("large") else ""
                    print(f"        {f['measured']:>8}  {x['fg']} on {x['bg']}, needs {x['need']:g}:1{large}{n}  {f['el']}{passes}")
                else:
                    print(f"        {f['el']}: {f['measured']}{passes}")
            if len(fs) > 12:
                print(f"        … and {len(fs) - 12} more")
            print(f"        Fix: {fix}")
    print()
    return fails


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("targets", nargs="+", help="URLs, folders or .html files")
    ap.add_argument("--floor", type=float, default=5.0)
    ap.add_argument("--candidates", action="store_true")
    ap.add_argument("--strict", action="store_true")
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    results = lint(to_urls(a.targets), {"floor": a.floor, "candidates": a.candidates})
    if a.json:
        print(json.dumps(results, indent=2))
        failed = any(r["error"] for r in results) or any(
            severity(f, a.strict) == "FAIL" for r in results for f in r["findings"])
        return int(failed)
    fails = report(results, a.strict)
    print(f"{fails} failing rule(s) across {len(results)} page(s)." if fails else "All ruled checks pass.")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
