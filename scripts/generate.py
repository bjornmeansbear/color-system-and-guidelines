#!/usr/bin/env python3
"""Candidate palettes: six jobs, every one measured, for voting.

A picked set is three colors (ground, text, accent). A project needs more:
a quieter text, a second accent for links, and the kind tints that mark
quotes, objects, people and terms. This script builds those larger sets
from kit.css's scales and keeps only the ones that pass every check below.
It never writes kit.css; picking is still pick.py's job, after a vote.

Jobs, in order:
    ground   the sheet
    text     body copy
    muted    datelines, captions: the quietest step of text's scale >= 5:1
    action   the one loud accent: buttons, stamps, focus
    link     the second accent: references, underlined links
    kinds    four tints behind text, one per kind of note (wjerk-notes
             public/interfaces.md, "Notes: marked by kind"); each has a written label too

Checks (all measured, numbers in the JSON):
    contrast   text, muted, action, link on ground >= 5:1 (PICK_FLOOR);
               text on every kind tint >= 5:1
    distance   OKLab distance (deltaE_ok) between colors that must not blur:
               action/link, action/text, link/text, muted/text, every kind
               pair, every kind against the ground
    colorblind the same distances after simulating deuteranopia and
               protanopia (Machado 2009, full severity), so action and link
               and the four kinds stay apart for about 1 in 12 men
    hue        action and link at least 50 degrees apart in OKLCH;
               the four kinds spread around the wheel
    loudness   action has more chroma than link: one loud accent
    balance    temperature (warm/cool share by hue) and lightness spread,
               reported, not filtered
    taste      the scale pairings Bjorn's votes on Wjavelength liked
               (snapshot in tools/taste-snapshot.json), smoothed so a
               pairing with two votes can't dominate

Usage:
    generate.py                     ten candidates, JSON to stdout
    generate.py --n 20 --out tools/candidates.json
    generate.py --set blackout-neon extend a picked set to six jobs
    generate.py --keep tools/candidates-round1.json:ledger-ribbon,butter-jam \
        --votes tools/votes-round1.json --mode light --n 12 \
        --out tools/candidates-round2.json
                                    next round: carry winners over, fold the
                                    A/B votes into taste, skip last round's
                                    sets, light sheets only
"""

import argparse
import itertools
import json
import math
import re
import sys
from pathlib import Path

from contrast import PICK_FLOOR, parse_kit, parse_picks, ratio, to_rgb

ROOT = Path(__file__).resolve().parent.parent
TASTE = ROOT / "tools" / "taste-snapshot.json"

# Thresholds. Measured starting points, not rulings: ASK ME before any
# becomes a rule in RULES.md.
D_ACCENTS = 0.12      # action vs link, normal vision
D_ACCENTS_CVD = 0.08  # action vs link, deutan and protan
D_TEXT = 0.10         # action vs text
D_LINK_TEXT = 0.10    # link vs text: a link reads as a color, not as ink
D_MUTED = 0.05        # muted vs text: a step you can see
D_KINDS = 0.06        # kind vs kind, normal vision
D_KINDS_CVD = 0.035   # kind vs kind, deutan and protan
D_KIND_GROUND = 0.04  # a tint you can see on the sheet
D_KIND_GROUND_DARK = 0.08  # dark tints need more: 0.04 vanished on brown-9
KIND_L_SPREAD = 0.10  # kinds within this lightness band: none louder
KIND_L_SPREAD_DARK = 0.20  # dark tints carry little chroma, so lightness
                      # has to do more of the work (ASK ME)
HUE_ACCENTS = 50      # degrees between action and link
ROOM = 7.0            # text needs this much for a muted tier to exist
ACCENT_L = (0.30, 0.92)  # OKLab lightness band where an accent still reads as a hue
AB_WEIGHT = 3         # one A/B vote counts as this many Wjavelength votes


# ---- color math ----------------------------------------------------------

def lin(c):
    c /= 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def oklab_lin(r, g, b):
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l, m, s = (math.copysign(abs(x) ** (1 / 3), x) for x in (l, m, s))
    return (0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
            1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
            0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s)


# Machado, Oliveira & Fernandes 2009, severity 1.0, applied to linear RGB.
CVD = {
    "deutan": ((0.367322, 0.860646, -0.227968), (0.280085, 0.672501, 0.047413), (-0.011820, 0.042940, 0.968881)),
    "protan": ((0.152286, 1.052583, -0.204868), (0.114503, 0.786281, 0.099216), (-0.003882, -0.048116, 1.051998)),
}


def views(rgb):
    """OKLab under normal vision, deutan and protan."""
    v = [lin(c) for c in rgb]
    out = {"normal": oklab_lin(*v)}
    for k, m in CVD.items():
        s = [min(1, max(0, sum(m[i][j] * v[j] for j in range(3)))) for i in range(3)]
        out[k] = oklab_lin(*s)
    return out


def dE(a, b):
    return math.dist(a, b)


def lch(lab):
    L, a, b = lab
    return L, math.hypot(a, b), math.degrees(math.atan2(b, a)) % 360


def hue_gap(h1, h2):
    d = abs(h1 - h2) % 360
    return min(d, 360 - d)


def warm(lab):
    """Warm, cool or neutral, by OKLCH hue. Neutrals under C 0.03."""
    L, C, h = lch(lab)
    if C < 0.03:
        return "neutral"
    return "warm" if (h < 115 or h >= 330) else "cool"


# ---- the kit -------------------------------------------------------------

STEP = re.compile(r"([a-z-]+)-(\d)$")


class Color:
    def __init__(self, name, rgb):
        self.name, self.rgb = name, rgb
        self.hex = "#%02X%02X%02X" % rgb
        self.v = views(rgb)
        self.lab = self.v["normal"]
        self.L, self.C, self.h = lch(self.lab)
        m = STEP.fullmatch(name)
        self.family = m.group(1) if m else "originals"
        self.step = int(m.group(2)) if m else None

    @staticmethod
    def family_of(name):
        m = STEP.fullmatch(name)
        return m.group(1) if m else "originals"

    def d(self, other, view="normal"):
        return dE(self.v[view], other.v[view])

    def worst(self, other):
        return min(self.d(other, k) for k in ("deutan", "protan"))


def load_kit():
    tokens = parse_kit()
    colors = {}
    for name in tokens:
        if (STEP.fullmatch(name) and not name.startswith(("color-", "space-", "text-", "leading-"))) or name.startswith("wjerk-"):
            if name in ("wjerk-white", "wjerk-black"):
                continue  # aliases of white-0 and black-9
            try:
                colors[name] = Color(name, to_rgb(tokens[name], tokens))
            except (ValueError, KeyError):
                pass
    return colors


def load_taste(rounds=()):
    """Wjavelength's pair shares, then A/B rounds folded in on top.

    An A/B vote says more than a yes/no on a random trio: it's one person
    choosing between two whole pages. Each one counts AB_WEIGHT times.
    The winner's pairs (text, action, link on its ground) score a yes,
    the loser's a no; both good is a yes for each, neither a no for each."""
    pairs, base = {"accent": {}, "text": {}}, 0.67
    if TASTE.exists():
        t = json.loads(TASTE.read_text())
        pairs, base = t["pairs"], t["base_rate"]
    pairs = {k: {p: list(v) for p, v in d.items()} for k, d in pairs.items()}
    for path in rounds:
        r = json.loads(Path(path).read_text())
        sets = {s["name"]: s["roles"] for s in json.loads(Path(path.replace("votes-", "candidates-")).read_text())}
        for v in r["votes"]:
            verdict = {"a": (1, 0), "b": (0, 1), "both": (1, 1), "neither": (0, 0)}[v["pick"]]
            for name, liked in zip((v["a"], v["b"]), verdict):
                ro = sets[name]
                g = Color.family_of(ro["ground"])
                for role, fg in (("text", ro["text"]), ("accent", ro["action"]), ("accent", ro["link"])):
                    key = f"{Color.family_of(fg)}|{g}"
                    share, n = pairs[role].get(key, (base, 0))
                    pairs[role][key] = [(share * n + liked * AB_WEIGHT) / (n + AB_WEIGHT), n + AB_WEIGHT]
    return pairs, base


# ---- scoring -------------------------------------------------------------

def taste_of(pairs, base, role, fg, ground, k=3.0):
    """Smoothed yes share for this scale on that ground's scale."""
    share, n = pairs.get(role, {}).get(f"{fg.family}|{ground.family}", (base, 0))
    return (share * n + base * k) / (n + k)


def muted_for(text, ground, colors):
    """pick.py's rule: the quietest step of text's scale still >= 5:1."""
    if ratio(text.rgb, ground.rgb) < ROOM or text.step is None:
        return None
    best = None
    for c in colors.values():
        if (c.family == text.family and c.name != text.name
                and PICK_FLOOR <= ratio(c.rgb, ground.rgb) < ratio(text.rgb, ground.rgb)):
            if best is None or ratio(c.rgb, ground.rgb) < ratio(best.rgb, ground.rgb):
                best = c
    if best and best.d(text) >= D_MUTED:
        return best
    return None


# wjerk-notes public/interfaces.md, "Notes: marked by kind": a kind keeps its family on every sheet,
# so a quote is yellow wherever it appears. Only the step changes.
KIND_FAMILIES = {"quote": "yellow", "object": "cornflower", "person": "orange", "term": "gray"}


def kinds_for(ground, text, colors):
    """One step per kind family, the set of four as far apart as it gets."""
    options = []
    for fam in KIND_FAMILIES.values():
        steps = [c for c in colors.values() if c.family == fam
                 and ratio(text.rgb, c.rgb) >= PICK_FLOOR
                 and (D_KIND_GROUND if ground.L >= 0.55 else D_KIND_GROUND_DARK) <= c.d(ground) <= 0.25]
        if not steps:
            return None
        options.append(steps)
    best, best_score = None, -1
    for combo in itertools.product(*options):
        Ls = [c.L for c in combo]
        if max(Ls) - min(Ls) > (KIND_L_SPREAD if ground.L >= 0.55 else KIND_L_SPREAD_DARK):
            continue
        pairs = list(itertools.combinations(combo, 2))
        n = min(a.d(b) for a, b in pairs)
        cvd = min(a.worst(b) for a, b in pairs)
        if n < D_KINDS or cvd < D_KINDS_CVD:
            continue
        # apart from each other first, then quiet: close to the sheet
        score = n + cvd - 0.5 * sum(c.d(ground) for c in combo) / 4
        if score > best_score:
            best, best_score = combo, score
    return list(best) if best else None


def measure(ground, text, muted, action, link, kinds):
    r = lambda fg: round(ratio(fg.rgb, ground.rgb), 2)
    kp = list(itertools.combinations(kinds, 2))
    return {
        "contrast": {"text": r(text), "muted": r(muted), "action": r(action), "link": r(link),
                     "text_on_kinds": [round(ratio(text.rgb, k.rgb), 2) for k in kinds]},
        "distance": {
            "action_link": round(action.d(link), 3),
            "action_link_cvd": round(action.worst(link), 3),
            "action_text": round(action.d(text), 3),
            "link_text": round(link.d(text), 3),
            "muted_text": round(muted.d(text), 3),
            "kinds_min": round(min(a.d(b) for a, b in kp), 3),
            "kinds_min_cvd": round(min(a.worst(b) for a, b in kp), 3),
            "kind_ground_min": round(min(k.d(ground) for k in kinds), 3),
        },
        "hue": {"action_link": round(hue_gap(action.h, link.h)),
                "action": round(action.h), "link": round(link.h)},
        "loudness": {"action_chroma": round(action.C, 3), "link_chroma": round(link.C, 3)},
        "balance": {
            "ground": warm(ground.lab),
            "warm_share": round(sum(warm(c.lab) == "warm" for c in (ground, text, action, link, *kinds)) / (4 + len(kinds)), 2),
            "ground_L": round(ground.L, 3),
            "mode": "dark" if ground.L < 0.55 else "light",
        },
    }


def build(ground, text, action, link, colors, pairs, base):
    """A full set from four choices, or None if any check fails."""
    muted = muted_for(text, ground, colors)
    if muted is None:
        return None
    kinds = kinds_for(ground, text, colors)
    if kinds is None:
        return None
    m = measure(ground, text, muted, action, link, kinds)
    t = {"text": taste_of(pairs, base, "text", text, ground),
         "action": taste_of(pairs, base, "accent", action, ground),
         "link": taste_of(pairs, base, "accent", link, ground)}
    score = (2 * t["action"] + t["text"] + t["link"]) / 4
    # one loud accent; a warm sheet; a little reward for clearance
    score += 0.05 * min(1, (action.C - link.C) / 0.05)
    score += 0.04 * (ground.C < 0.03 or ground.h < 115 or ground.h >= 330)
    score += 0.02 * min(1, m["distance"]["action_link_cvd"] / 0.15)
    return {
        "score": round(score, 3),
        "taste": {k: round(v, 2) for k, v in t.items()},
        "roles": {
            "ground": ground.name, "text": text.name, "muted": muted.name,
            "action": action.name, "link": link.name,
            "kinds": dict(zip(KIND_FAMILIES, (k.name for k in kinds))),
        },
        "hex": {
            "ground": ground.hex, "text": text.hex, "muted": muted.hex,
            "action": action.hex, "link": link.hex,
            "kinds": dict(zip(KIND_FAMILIES, (k.hex for k in kinds))),
        },
        "measured": m,
    }


def accents_ok(ground, text, action, link):
    return (action.family != text.family and link.family != text.family
            and ratio(action.rgb, ground.rgb) >= PICK_FLOOR and ratio(link.rgb, ground.rgb) >= PICK_FLOOR
            and action.d(link) >= D_ACCENTS and action.worst(link) >= D_ACCENTS_CVD
            and action.d(text) >= D_TEXT and link.d(text) >= D_LINK_TEXT
            and hue_gap(action.h, link.h) >= HUE_ACCENTS
            and action.C > link.C and action.C >= 0.08 and link.C >= 0.07
            # an accent reads as a color only away from black and white
            and all(ACCENT_L[0] <= c.L <= ACCENT_L[1] for c in (action, link)))


def candidates(colors, pairs, base, per_ground=3, mode=None):
    out = []
    for g in colors.values():
        if mode and (g.L < 0.55) != (mode == "dark"):
            continue
        on = [c for c in colors.values() if c is not g and ratio(c.rgb, g.rgb) >= PICK_FLOOR]
        texts = sorted((c for c in on if ratio(c.rgb, g.rgb) >= ROOM and c.C < 0.06),
                       key=lambda c: -taste_of(pairs, base, "text", c, g))[:4]
        accents = sorted((c for c in on if c.C >= 0.04),
                         key=lambda c: -taste_of(pairs, base, "accent", c, g))[:14]
        found = []
        for t in texts:
            for a, l in itertools.permutations(accents, 2):
                if accents_ok(g, t, a, l):
                    s = build(g, t, a, l, colors, pairs, base)
                    if s:
                        found.append(s)
        found.sort(key=lambda s: -s["score"])
        out.extend(found[:per_ground])
    return out


def diverse(sets, colors, n, given=(), mode=None, avoid=()):
    """Best-first, but no two alike: grounds apart, a mix of light and dark."""
    chosen = list(given)
    n += len(chosen)
    n_given = len(chosen)
    want_dark = {"dark": n, "light": 0}.get(mode, n // 2)
    for s in sorted(sets, key=lambda s: -s["score"]):
        g = colors[s["roles"]["ground"]]
        a = colors[s["roles"]["action"]]
        m = s["measured"]["balance"]["mode"]
        if sum(c["measured"]["balance"]["mode"] == m for c in chosen) >= (want_dark if m == "dark" else n - want_dark):
            continue
        G = lambda c: colors[c["roles"]["ground"]]
        A = lambda c: colors[c["roles"]["action"]]
        near = lambda c: G(c).d(g) < 0.06 and A(c).d(a) < 0.10
        clash = (any(near(c) or G(c).family == g.family for c in chosen)
                 or any(near(c) for c in avoid))
        if clash:
            continue
        chosen.append(s)
        if len(chosen) == n:
            break
    return chosen[n_given:]


def extend_pick(name, colors, pairs, base):
    """A picked set grown to six jobs: its ground, text, accent kept."""
    p = parse_picks()[name]
    g, t, a = colors[p["ground"]], colors[p["text"]], colors[p["accent"]]
    links = sorted((c for c in colors.values() if accents_ok(g, t, a, c)),
                   key=lambda c: -(taste_of(pairs, base, "accent", c, g) + 0.2 * min(1, a.worst(c) / 0.15)))
    for l in links:
        s = build(g, t, a, l, colors, pairs, base)
        if s:
            s["from_pick"] = name
            return s
    return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--n", type=int, default=10)
    ap.add_argument("--out")
    ap.add_argument("--set", action="append", default=[], help="extend a picked set (repeatable)")
    ap.add_argument("--keep", help="carry sets over by name from a candidates file: file:name,name")
    ap.add_argument("--votes", action="append", default=[], help="fold an A/B round into taste (tools/votes-roundN.json)")
    ap.add_argument("--mode", choices=("light", "dark"), help="only light or only dark sheets")
    args = ap.parse_args()
    colors = load_kit()
    pairs, base = load_taste(args.votes)
    result = []
    if args.keep:
        path, names = args.keep.split(":")
        prev = {s["name"]: s for s in json.loads(Path(path).read_text())}
        seen_before = {json.dumps(s["roles"], sort_keys=True) for s in prev.values()}
        for name in names.split(","):
            s = dict(prev[name])
            s["kept_from"] = Path(path).name
            result.append(s)
    for name in args.set:
        s = extend_pick(name, colors, pairs, base)
        print(f"{name}: {'extended' if s else 'no six-job set passes'}", file=sys.stderr)
        if s:
            result.append(s)
    pool = candidates(colors, pairs, base, mode=args.mode)
    print(f"{len(pool)} full sets pass every check", file=sys.stderr)
    taken = {json.dumps(s["roles"], sort_keys=True) for s in result}
    if args.keep:
        taken |= seen_before  # sets voted on last round come back only by --keep
    pool = [s for s in pool if json.dumps(s["roles"], sort_keys=True) not in taken]
    # last round's sets count as already chosen, so new ones differ from them too
    before = [s for s in prev.values() if s["name"] not in names.split(",")] if args.keep else []
    new = diverse(pool, colors, args.n - len(result), result, args.mode, before)
    result += new
    text = json.dumps(result, indent=1)
    if args.out:
        Path(args.out).write_text(text + "\n")
    else:
        print(text)


if __name__ == "__main__":
    main()
