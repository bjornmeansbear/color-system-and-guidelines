#!/usr/bin/env python3
"""Picked sets: the ground / text / accent sets marked USE THIS.

A picked set lives in kit.css as a named block, so every project that links
kit.css can use it by name:

    <html data-set="notepad-eraser">

Wjavelength's results page reads the same block and stamps those sets
USE THIS. Picking is deliberate, never a click on the public site.

Usage:
    pick.py list
    pick.py add <name> <ground> <text> <accent>   e.g. pick.py add notepad-eraser yellow-0 black-9 pink-5
    pick.py remove <name>
    pick.py rename <old> <new>

Names follow RULES.md "Picked sets": two words, the ground's thing first and
the accent's thing second, lowercase, joined with a hyphen (notepad-eraser).
Things, not adjectives; no color words, no numbers. The script refuses a
name with digits, a third word, a color word, or one that's already taken.

Tokens are kit.css names without the dashes. A set must clear AA (4.5:1)
for both text and accent on its ground, or it isn't written.
"""

import re
import sys

from contrast import KIT, PICKED, luminance, parse_kit, parse_picks, ratio, to_rgb

START = "/* ---- picked sets ----"
END = "/* ---- end picked sets ---- */"
HEADER = f"""{START}
   Sets marked USE THIS, written by scripts/pick.py (don't hand-edit the
   format: the script and Wjavelength both parse it). Put one on any
   element, usually <html>: <html data-set="notepad-eraser">. A set is fixed
   colors, like an object, so it holds in dark mode too; every border and
   muted tone follows its text, the way trady's kits do. */"""


# Color words a name can't use: every scale in kit.css, plus the usual ones.
COLOR_WORDS = {
    "red", "orange", "yellow", "green", "blue", "purple", "pink", "brown",
    "black", "white", "gray", "grey", "goldenrod", "cornflower", "cream",
    "olive", "navy", "lilac", "mauve", "tan", "beige", "teal", "maroon",
    "crimson", "scarlet", "magenta", "cyan", "violet", "indigo", "gold",
    "silver", "ivory", "khaki", "umber", "ochre", "sienna", "rose", "amber",
    "coral", "peach", "salmon", "lavender", "plum", "burgundy", "wine",
    "straw", "rust", "taupe", "fuchsia", "turquoise", "aqua", "lime",
    "mint", "sage", "mustard", "brick", "blush", "charcoal", "ebony",
}


def bad_name(name):
    """Why a name breaks the naming rule, or None if it's fine."""
    if not re.fullmatch(r"[a-z]+-[a-z]+", name):
        return "two lowercase words joined by a hyphen, no numbers: ground's thing, then accent's (notepad-eraser)"
    words = set(name.split("-")) | {w for w in re.findall(r"[a-z]+", name)}
    families = {m for m in re.findall(r"--([a-z]+(?:-[a-z]+)*)-\d:", KIT.read_text())}
    colors = COLOR_WORDS | {w for f in families for w in f.split("-")}
    hit = sorted(words & colors)
    if hit:
        return f"no color words in a name ({', '.join(hit)})"
    return None


def block(name, g, t, a, dark):
    scheme = " color-scheme: dark;" if dark else ""
    return (
        f'[data-set="{name}"] {{\n'
        f"  --color-bg: var(--{g}); --color-surface: var(--{g}); --color-surface-2: var(--{g});\n"
        f"  --color-text: var(--{t}); --color-text-muted: var(--{t}); --color-text-subtle: var(--{t});\n"
        f"  --color-border: var(--{t}); --color-border-subtle: var(--{t}); --color-frame: var(--{t});\n"
        f"  --color-accent: var(--{a}); --color-accent-hover: var(--{a});\n"
        f"  background: var(--color-bg); color: var(--color-text);{scheme}\n"
        f"}}"
    )


def write(picks, tokens):
    body = [HEADER]
    for name, p in picks.items():
        g = to_rgb(p["ground"], tokens)
        body.append(block(name, p["ground"], p["text"], p["accent"], luminance(g) <= 0.183))
    body.append(END)
    new = "\n".join(body)
    css = KIT.read_text()
    if PICKED.search(css):
        css = PICKED.sub(lambda _: new, css)
    else:
        css = css.rstrip("\n") + "\n\n" + new + "\n"
    KIT.write_text(css)


def main():
    args = sys.argv[1:]
    tokens = parse_kit()
    picks = parse_picks()

    if not args or args[0] == "list":
        if not picks:
            print("No picked sets yet.")
        for name, p in picks.items():
            print(f"  {name:<20} {p['ground']} / {p['text']} / {p['accent']}")
        return 0

    if args[0] == "add" and len(args) == 5:
        name, g, t, a = (x.lstrip("-") for x in args[1:])
        if bad_name(name):
            sys.exit(f"name: {bad_name(name)}")
        try:
            gr = to_rgb(g, tokens)
            rt, ra = ratio(to_rgb(t, tokens), gr), ratio(to_rgb(a, tokens), gr)
        except KeyError as e:
            sys.exit(f"no token --{e.args[0]} in kit.css")
        if rt < 4.5 or ra < 4.5:
            sys.exit(f"not picked: text {rt:.2f}:1, accent {ra:.2f}:1 on {g}; both need 4.5:1")
        if name in picks:
            sys.exit(f"{name} is already a picked set ({'/'.join(picks[name].values())}); pick another name, or remove it first")
        for other, p in picks.items():
            if (p["ground"], p["text"], p["accent"]) == (g, t, a):
                sys.exit(f"already picked as {other}")
        picks[name] = {"ground": g, "text": t, "accent": a}
        write(picks, tokens)
        print(f"picked {name}: {t} {rt:.2f}:1, {a} {ra:.2f}:1 on {g}")
        return 0

    if args[0] == "remove" and len(args) == 2:
        if args[1] not in picks:
            sys.exit(f"no picked set named {args[1]}")
        del picks[args[1]]
        write(picks, tokens)
        print(f"removed {args[1]}")
        return 0

    if args[0] == "rename" and len(args) == 3:
        old, new = args[1], args[2]
        if old not in picks:
            sys.exit(f"no picked set named {old}")
        if new in picks:
            sys.exit(f"{new} is already a picked set")
        if bad_name(new):
            sys.exit(f"name: {bad_name(new)}")
        picks = {(new if k == old else k): v for k, v in picks.items()}
        write(picks, tokens)
        print(f"renamed {old} to {new}")
        return 0

    sys.exit(__doc__)


if __name__ == "__main__":
    sys.exit(main())
