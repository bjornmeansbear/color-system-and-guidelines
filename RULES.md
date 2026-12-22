# Design rules

The brand guide: color and type rules, the "why" behind `kit.css`.
Extracted from what's actually shipped in onething, a.wjerk.shop,
bjornpaedia, and oblique, plus direct answers where code alone couldn't
say why. This document changes as the kit changes — rename, restructure,
and rewrite sections freely as more projects get folded in (ookb.co,
oblique.ookb.co, wjerk.shop, whatever's next). Nothing here is precious.

## The other rules: interfaces, books, talks, and how to decide

Since 2026-12-22 this file holds only color and type. The rest of the
rules moved to wjerk-notes, in its `public/` folder, and are published on
[Bjornpaedia](https://bjornpaedia.wjerk.shop):

- [How I Decide What to Make](https://bjornpaedia.wjerk.shop/static/How%2520I%2520Decide%2520What%2520to%2520Make.html)
- [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- [Talk Rules](https://bjornpaedia.wjerk.shop/static/Talk%2520Rules.html)
- [Book Rules](https://bjornpaedia.wjerk.shop/static/Book%2520Rules.html)
- [New Project Checklist](https://bjornpaedia.wjerk.shop/static/New%2520Project%2520Checklist.html), run before any new project

A section name in quotes below that isn't in this file is on one of those
pages. Sections that moved:

- "Ethos: do more with less": [How I Decide What to Make](https://bjornpaedia.wjerk.shop/static/How%2520I%2520Decide%2520What%2520to%2520Make.html)
- "Decisions: measured, ruled, or asked": [How I Decide What to Make](https://bjornpaedia.wjerk.shop/static/How%2520I%2520Decide%2520What%2520to%2520Make.html)
- "Tells: defaults nobody asked for": [How I Decide What to Make](https://bjornpaedia.wjerk.shop/static/How%2520I%2520Decide%2520What%2520to%2520Make.html)
- "Scope note: the ookb.co / wjerk.shop family": [How I Decide What to Make](https://bjornpaedia.wjerk.shop/static/How%2520I%2520Decide%2520What%2520to%2520Make.html)
- "Signatures: what makes it a Wjerk project": [How I Decide What to Make](https://bjornpaedia.wjerk.shop/static/How%2520I%2520Decide%2520What%2520to%2520Make.html)
- "Open by default: the design commons and the family web": [How I Decide What to Make](https://bjornpaedia.wjerk.shop/static/How%2520I%2520Decide%2520What%2520to%2520Make.html)
- "Structure: rules, not chrome": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- "States and errors: never by color alone": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- "Auditing: one card per finding": [How I Decide What to Make](https://bjornpaedia.wjerk.shop/static/How%2520I%2520Decide%2520What%2520to%2520Make.html)
- "Phone numbers: tap to call": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- "Viewer settings: theirs to set, always honored": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- "Images": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- "Motion": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- "Presentations: the slide is not the script": [Talk Rules](https://bjornpaedia.wjerk.shop/static/Talk%2520Rules.html)
- "Presentations: plain, aphoristic, unexplaining": [Talk Rules](https://bjornpaedia.wjerk.shop/static/Talk%2520Rules.html)
- "Presentations: density, and the shrink tell": [Talk Rules](https://bjornpaedia.wjerk.shop/static/Talk%2520Rules.html)
- "Presentations: the deck is the essay's pull-quotes": [Talk Rules](https://bjornpaedia.wjerk.shop/static/Talk%2520Rules.html)
- "Presentations: one axis of visual coherence, not two": [Talk Rules](https://bjornpaedia.wjerk.shop/static/Talk%2520Rules.html)
- "Presentations: a closed set of layouts": [Talk Rules](https://bjornpaedia.wjerk.shop/static/Talk%2520Rules.html)
- "Presentations: imagery": [Talk Rules](https://bjornpaedia.wjerk.shop/static/Talk%2520Rules.html)
- "Presentations: featuring images in HTML decks": [Talk Rules](https://bjornpaedia.wjerk.shop/static/Talk%2520Rules.html)
- "Presentations: reuse before making": [Talk Rules](https://bjornpaedia.wjerk.shop/static/Talk%2520Rules.html)
- "Presentations: sourcing, in this order": [Talk Rules](https://bjornpaedia.wjerk.shop/static/Talk%2520Rules.html)
- "Presentations: local files, never hotlinks": [Talk Rules](https://bjornpaedia.wjerk.shop/static/Talk%2520Rules.html)
- "PDF generation: Markdown → pandoc → WeasyPrint": [Book Rules](https://bjornpaedia.wjerk.shop/static/Book%2520Rules.html)
- "Bjook: books → HTML → WeasyPrint": [Book Rules](https://bjornpaedia.wjerk.shop/static/Book%2520Rules.html)
- "Book documentation: a finished book on the web": [Book Rules](https://bjornpaedia.wjerk.shop/static/Book%2520Rules.html)
- "Transparency: the receipt": [How I Decide What to Make](https://bjornpaedia.wjerk.shop/static/How%2520I%2520Decide%2520What%2520to%2520Make.html)
- "Risograph": [Book Rules](https://bjornpaedia.wjerk.shop/static/Book%2520Rules.html)
- "Slideshows / unattended players": [Talk Rules](https://bjornpaedia.wjerk.shop/static/Talk%2520Rules.html)
- "Slide decks: talks vs. teaching support": [Talk Rules](https://bjornpaedia.wjerk.shop/static/Talk%2520Rules.html)
- "Presentations: how the Figma file is built": [Talk Rules](https://bjornpaedia.wjerk.shop/static/Talk%2520Rules.html)
- "Layout: mobile-first, the browser's own flexibility": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- "Layout: a record as one table": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- "Layout: a talk as an essay with slides": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- "Layout: the spread, two archives side by side": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- "Layout: stacked sheets (candidate, not shipped)": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- "Notes: marked by kind (candidate, not shipped)": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- "Rooms: one shell, many rooms": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- "Dates and places (candidate, not shipped)": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- "Navigation: one bar, grouped, a second row for the group": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- "Data on screen": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- "Data portability: plain text as the canonical form": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- "Capture screens: the screen is the physical thing": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- "Icons: one family across sites and apps": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)
- "Interface icons: where to find them": [Interface Rules](https://bjornpaedia.wjerk.shop/static/Interface%2520Rules.html)

## Contrast: high-contrast pairs only, always verified

Near-black text on a light background, or the reverse — never mid-gray on
light-gray. This isn't a stylistic default, it's load-bearing: a past pass
on onething shipped a "muted" text token that actually failed WCAG AA
(4.35:1) despite reading fine as an isolated swatch. Any new "muted" or
"subtle" token gets its computed contrast checked against the real
background it sits on before it ships — don't trust the name.

**The floor is 5:1 for all text**, not only inside picked sets: body, muted,
links, buttons, labels, placeholders, large type included. AA is 4.5:1; the
extra half point is for legibility. Decided 2026-12-08, extending the
picked-set floor of 2026-12-07. That moved the kit's link pink from
`pink-5` (4.78:1) to `pink-6` (7.33:1). Check: `scripts/contrast.py`
fails any semantic pair under 5:1, and `scripts/lint.py` fails any
rendered text under it.

Focus is always visible — thick, accent-colored outline via
`:focus-visible`. Never suppressed.

**The browser's own ring counts.** Where a site hasn't styled focus, the
browser's default outline is good enough (Bjorn, 2026-12-08). What fails is
hiding it (`outline: none`, `outline: 0`) without putting something visible
in its place. A ring the site draws itself is 2px or thicker and 3:1 or
better against the ground. Check: `scripts/lint.py` focuses each link and
control; nothing visible changing is a failure, and so is a custom ring
under 2px or 3:1.

**Whatever hover reveals, tap and keyboard reach too.** taste-translator's
cards showed their rate/translate controls on mouse hover only, so they were
unreachable on a phone and by keyboard. Now a tap (press and release
without moving) or keyboard focus *selects* a card, and selection shows the
same controls. Selected is drawn as a doubled rule. Two catches found
building it (2026-10-15):

- Count hover only for `pointerType === 'mouse'`. Touch fires
  `pointerenter`/`mouseenter` with no matching leave, so cards stuck "hovered".
- A popup can't rely on hover-out to close. Close it on Esc and on any press
  outside it. Run its Esc handler in the capture phase and
  `preventDefault()`, so Esc closes only the innermost thing (the menu) and
  not its parent (the selection), and focus returns to the button that
  opened it. Two refinements for edge-to-edge block
links (nav cells, full-width cards): inset the ring (negative
`outline-offset`) so the screen edge or an `overflow: hidden` parent can't
cut it off, and give focus the same filled state as hover. On that accent
fill the ring switches to the text color, since an accent ring on an accent
ground disappears. Likewise on an inverted (ink-filled) cell, such as a
selected tab, the ring switches to the ground color: pink on ink is 2.87:1
light (`pink-5` on `wjerk-black`) and 2.14:1 dark (`pink-3` on `brown-0`),
under the 3:1 a focus indicator needs.

Sources: Alan Dalton,
["Good designers, bad websites: a proposal"](https://alistapart.com/article/good-designers-bad-websites-a-proposal/)
(A List Apart): accessibility personas and recognition over recall, to catch
problems while designing rather than after, which is why contrast is checked
as tokens are chosen. The [A11y Project](https://www.a11yproject.com/) for
practical checklists. The palette-as-a-system thinking behind the ten-step
scales and computed pairs comes from Jxnblk and MrMrs:
[Palx](https://github.com/jxnblk/palx),
[Hello Color](https://jxnblk.com/hello-color),
[Colorable](https://colorable.jxnblk.com/)
([source](https://github.com/jxnblk/colorable)),
["Color palette documentation for living style guides"](https://jxnblk.com/blog/color-palette-documentation-for-living-style-guides),
MrMrs's ["Counting accessible color combinations"](https://mrmrs.cc/writing/counting-accessible-color-combinations/)
and [color-systems](https://github.com/mrmrs/color-systems), and
[Randoma11y](https://randoma11y.com/). The `color-expert` skill is MrMrs's
[skill.color-expert](https://github.com/mrmrs/skill.color-expert).

**A color is judged only next to another color.** No color in the kit is
good or bad on its own, so nothing rates one alone: not the voter, not the
results, not a palette review. The smallest thing a judgment is about is a
pair (a text or accent on its ground), and a set of three is what gets used.
Contrast is a property of the pair too. Wjavelength's results and its map
(every pairing in `kit.css`) are built on pairs for this reason (2026-11-30).

**Picked sets: the ones marked USE THIS.** A ground / text / accent set
Kristian has chosen lives in `kit.css` as a named block, so any project that
links the kit can use it by name: `<html data-set="name">`, or on any one
element. A set is fixed colors, like an object, so it holds in dark mode;
its borders follow its text, and its muted tone is its own step (below).
Sets are added only with
`scripts/pick.py add <name> <ground> <text> <accent> [muted]`, which refuses
anything under 5:1 for text, muted or accent (below), never from Wjavelength's public
page. The results page stamps them USE THIS and keeps showing their votes.
Reach for a picked set before composing a new trio (2026-11-30).

**Picked sets: a muted tier per set.** Every picked set carries its own
`--color-text-muted` (and `-subtle`, the same value). The kit's default
muted, `gray-6` (`#535348`), is tuned for the cream ground and fails on dark
sets: 2.61:1 on Blackout-Neon, 1.07:1 on Kiln-Spark. Found 2026-12-07 when a
set was tried on kristian.bjornard.com, whose copy of `kit.css` predated the
picked sets, so the default muted leaked through. Checkable:

- **Every role in a set clears 5:1** on the set's own ground: text, muted
  and accent (`PICK_FLOOR` in `contrast.py`). AA is 4.5:1; the extra half
  point is for legibility, above all in small type, where muted text lives
  (`--text-sm`, `--text-xs`). It narrows the palette; that's the trade.
  Decided 2026-12-07.
- Muted comes from the text's own scale: the quietest step that still
  clears 5:1. Same hue as the text, so it reads as quieter, not as another
  color.
- If the text is under **7:1**, there's no room for a quieter tier: muted is
  the text. Hierarchy comes from size, italics or the label style instead.
  Today that's Coal-Lantern and Seance-Ink.
- `pick.py` derives it on `add` (or takes a sixth argument), and
  `pick.py muted <name> [token]` or `muted --all` re-derives it.
  `contrast.py` audits text, muted and accent for every set.
- A project that copies `kit.css` gets the muted tier only after
  `sync.py`. A stale copy is how the leak above happened.

**Kiln-Spark's ground is `red-6`** (`#8E2A2F`), not `--wjerk-red`
(`#9F5B59`). On the old ground its text was 4.82:1, AA by a hair and no
room for a muted tier. On `red-6`: text 7.86:1, muted `white-9` 5.56:1,
accent 7.82:1. The same red as the Fraunces heads in the first room, so
frame and heads share one red. Decided 2026-12-07.

**Lifted to 5:1** the same day: Notepad-Eraser's accent `pink-5` to
`pink-6` (4.76 to 7.30:1); Parade-Confetti's ground `pink-5` to `pink-6`
(text 4.78 to 7.33:1, accent 7.30:1); Seance-Ink's text `black-9` to
`purple-gray-9` (4.77 to 6.67:1, the ground's own hue). Wjavelength keys
votes by trio, so each old trio keeps its votes.

**Naming a picked set.** Two words: the ground's thing first, the accent's
thing second, lowercase, joined with a hyphen (`notepad-eraser`: a yellow
legal pad, a pink eraser). Things, not adjectives; conceptual is good, an
image or an idea more than a description (`seance-ink`, `library-valentine`,
`blackout-neon`). No color words and no numbers: never `pink-lamp`, never
`earth2`. `pick.py` refuses a name with digits, a third word, a color word
(any kit scale name, plus the usual ones like cream, navy, plum), or one
that's taken.

**The word bank.** Names come easiest from Kristian's own vocabulary, the
nouns that recur across sentence-a-day, a-poem-a-day and the essays
(counted 2026-11-30). Not a closed list; a starting place.

- *Commons and pragmatic utopia:* commons, library, workshop, manifesto,
  maintenance, permission, license, freedom, welfare, reuse, pause, house,
  home, futures, ecovention, centaur
- *Earth and energy:* snow, water, wood, acre, field, river, battery,
  solar, carbon, drawdown, waste, darwin
- *Conceptual art and systems:* chair (the most-used object, 118 times),
  concept, object, pattern, sign, constraint, script, prompt, register,
  unit, draft, poster
- *Making and tools:* tiddler, wiki, arena, machine, template, paper, page,
  print, font, code, repo, server

Pair a ground word from anywhere with an accent word from anywhere:
`commons-lantern`, `manifesto-snow`, `battery-valentine`,
`drawdown-neon`, `workshop-permission`.

**Placeholder text is set, never left to the browser.** Chrome’s default placeholder gray (`#757575`) is 4.35:1 on `white-0`, just under AA. Set `::placeholder` to the ink at 70% opacity, the same tone as figure captions: 5.33:1. Found building a.wjerk.shop’s works.html search box (2026-10-29).

## Color: pink is the home accent, not blue

`--color-accent` is Wjerk pink (`--pink-5` / `--pink-6`), the color that's
carried through every past iteration of this work. Blue showed up in
a.wjerk.shop, bjornpaedia, and oblique's `--color-accent` only because it
was a convenient default when nothing else was decided — it wasn't a
deliberate choice, so it doesn't get to be the kit's default going forward.

Pink is a deliberate choice for a.wjerk.shop specifically: the site is
climate/sustainability-design work, and the expected accent for "eco" is
green or blue. Pink reads as a surprise instead of the cliché — a
subversion, and unmistakably "mine" across every past pass at this palette.

**Pink is the home accent, not the only one.** A project may take any
bright Wjerk color as its accent (orange, red, goldenrod, cornflower) and
override `--color-accent` with it, contrast-checked like any other pair.
The palette should work so that any bright, interesting color in it can
carry a layout. That lets a family of tools and apps vary while still
living in the same aesthetic universe. What's still out is default blue,
picked because nothing else was decided. Decided 2026-11-24.

**Accent sets, measured.** An accent is six tokens, not one: accent, hover
and pale tint, each in light and dark. Every set below uses the method
pink's was chosen by (and reproduces pink's exactly): in light mode, the
lightest step that passes AA on the White, hover one step darker, tint
step 0. In dark mode, the darkest step that passes AAA on `--brown-9`,
hover one step lighter, tint step 8. Ratios are against the ground; each
accent and hover also carries ground-colored button text at the same
ratio. Measured with `contrast.py`'s own parser, 2026-11-24.

| Hue | Light: accent / hover / tint | Dark: accent / hover / tint |
|---|---|---|
| pink | `5` 4.78 · `6` 7.33 · `0` | `3` 8.80 · `2` 11.07 · `8` |
| red | `5` 4.72 · `6` 7.86 · `0` | `3` 9.98 · `2` 12.45 · `8` |
| orange | `5` 4.65 · `6` 7.71 · `0` | `3` 10.18 · `2` 13.17 · `8` |
| purple | `5` 4.51 · `6` 7.55 · `0` | `3` 10.37 · `2` 13.67 · `8` |
| goldenrod | `6` 7.34 · `7` 12.01 · `0` | `4` 7.06 · `3` 10.51 · `8` |
| cornflower | `6` 7.38 · `7` 12.05 · `0` | `4` 7.02 · `3` 10.50 · `8` |
| green | `6` 7.11 · `7` 11.80 · `0` | `4` 7.23 · `3` 10.76 · `8` |
| blue | `6` 7.23 · `7` 11.90 · `0` | `4` 7.12 · `3` 10.58 · `8` |
| yellow | `6` 7.20 · `7` 11.82 · `0` | `4` 7.13 · `3` 10.65 · `8` |

- **Two families.** Pink, red, orange and purple pass at step 5. The
  others' step 5 falls just short on the White (goldenrod 4.39,
  cornflower 4.44, the rest 4.28–4.32), so their light accent is step 6,
  noticeably darker. Goldenrod-6 (`rgb(101,80,0)`) and yellow-6
  (`rgb(92,85,0)`) read olive-brown, not gold or yellow, and blue-6 is a
  gray teal. Measured, they pass. Whether they still read as the color is
  a judgement: ASK ME before using one. Purple-5 passes by a hair (4.51).
- **Text on the tint.** In light mode, accent-colored text on the step-0
  tint uses the hover step: the accent step fails there for pink (3.63),
  red, orange and purple. Hover on tint is 5.57 (pink) and up. In dark
  mode the accent on the step-8 tint passes for every hue (6.30 and up).
  Ink on the tint is AAA everywhere (10.44+ light, 15.37+ dark).
- **Override both modes.** A project override loaded after `kit.css` wins
  in dark mode too, so setting the accent once gives dark mode the light
  step (orange-5 is 4.13:1 on `--brown-9`, a fail). Set both:

```css
:root {
  --color-accent: var(--orange-5);
  --color-accent-hover: var(--orange-6);
  --color-accent-subtle: var(--orange-0);
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --color-accent: var(--orange-3);
    --color-accent-hover: var(--orange-2);
    --color-accent-subtle: var(--orange-8);
  }
}
:root[data-theme="dark"] {
  --color-accent: var(--orange-3);
  --color-accent-hover: var(--orange-2);
  --color-accent-subtle: var(--orange-8);
}
```

The dark selectors outrank the plain `:root` override, and a page pinned
with `data-theme="light"` keeps the light set.

Which pink: the original Wjerk Pink's, softer and dustier than the hot pink
the kit carried until 2026-09-11. The scale was rebuilt at the original's
chroma so one family covers both roles by step — around `pink-4` for display
type and fills, `pink-6` (7.33:1 on the White) wherever pink carries small
text: links, buttons, the focus ring. `pink-5` (4.78:1) carried text until
the 5:1 floor covered all text (2026-12-08). One accent, not two pinks.

## Color: yellowish-gray background, dark brown line work

The default bg/text pairing (`--color-bg: var(--wjerk-white)`, `--color-text:
var(--wjerk-black)`) isn't an arbitrary landing spot — a warm, slightly
yellowish-gray ground with dark brown line work on top is a recurring
personal trope independent of this kit, and the semantic tokens already
encode it as the default rather than plain black-on-white. Projects can
still override it, same as the accent, but this pairing is the answer
unless there's a specific reason to change it.

Since 2026-09-11 the pair is the palette's own White (#F8FAE7) and Black
(#2D2826) — `--wjerk-white` / `--wjerk-black`, 13.73:1 — rather than the
near-matches `gray-0` and `brown-8` (16.94:1) the kit used before. Muted text
(`--gray-6`) is 7.34:1 on the White; the pink accent 4.78:1.

**Papers and inks.** The pair also heads two scales of its own (2026-09-11),
so the color story has range without leaving it:

- **`white-0` → `white-9`, papers.** `white-0` is the White exactly; each step
  warmer and creamier, to a butter cream (#E1D3A0). The Black holds on every
  one (≥9.72:1), and so do `gray-6` labels (≥5.20), the pink line (≥3.48) and
  the green line (≥3.03). Neighboring steps are close (ΔE ~1.4) — paper
  stocks, not a ramp.
- **`black-0` → `black-9`, inks.** `black-9` is the Black exactly; lighter
  warm charcoals below it, every one AA as text on the White (`black-0`
  5.69:1 up to 13.73:1). `black-7` is the palette's Brown (#3C3634, ΔE 0.8).

They break the kit's usual shape — the hue scales run pale to near-black
across all ten steps — because they're a material, not a hue.

## Typography: open/libre first, system default when low-energy

The ethos, not a fixed typeface: every font used is either an open/libre
license (OFL etc., self-hosted — see oblique's Basteleur and Sligoil
Micro) or the system font stack. Never a commercial/proprietary webfont.
Within that constraint, typefaces vary a lot project to project — the
constant is the license, not the letterforms.

`--font-sans` in `kit.css` is the system-stack "low-energy" default —
reach for it when a project doesn't need its own voice. `--font-display`
starts out equal to `--font-sans`; a project earns its own display font by
self-hosting an OFL typeface and overriding the variable, the way oblique
does. Not every project needs a --font-display override — system-sans-only
(onething, a.wjerk.shop, bjornpaedia) is a legitimate, common outcome, not
a fallback to feel bad about.

## Typography: the roster

**Show how much open type there is.** Using a wide range of libre type is
part of the argument, not a lack of discipline: "trying to show maximum
open-source-ness where possible." Where a project allows, reach past the
roster into the whole library. `~/Code/libreFontLibrary/fonts.toml` lists
about 190 families, each with its license checked upstream (`license =
"unverified"` or `"none-found"` means don't ship it). New finds land in
the libretype Are.na channel first. Don't treat its `favourite` field as
this roster: `build_manifest.py` rebuilds it from the 2018 list.

**Treat type like a specimen, where useful.** Name the typeface, its
designer or foundry, and its license where the reader can see them (a
colophon, a caption, a footer), and show the face doing what it's good
at. The type is part of the content, not only the vehicle. Not in forms
and app controls, where naming the face is noise, and never inside body
text, where it would interrupt the reading: credit it in a colophon or
footer instead. Decided 2026-11-24.

**The current roster** (2026-11-24, his picks). All OFL, all in the
library (EB Garamond added 2026-11-24). The jobs are
Claude's first guesses, not yet confirmed: ASK ME before relying on one.

| Workhorses: text, UI, code | Guessed job |
|---|---|
| Work Sans | workhorse sans |
| Libre Franklin | sans, more traditional |
| Gentium (SIL) | text serif, long reading |
| EB Garamond (Georg Duffner, Octavio Pardo) | classic book serif |
| Crimson Pro | old-style book serif |
| Newsreader (Production Type) | screen and newspaper text serif |
| IBM Plex Mono | workhorse mono: code, data |

| Voices: headlines, posters, moments | Guessed job |
|---|---|
| Basteleur (Velvetyne) | headlines, the current favorite. `400` is Bold, `300` is Moonlight |
| League Gothic | condensed, poster |
| Le Murmure (Velvetyne) | display, tall and sharp |
| Young Serif | display serif, heavy and warm |
| Yatra One | display, Latin and Devanagari |
| Space Mono | mono with personality |
| Sligoil (Velvetyne) | ? |
| Anthony (Velvetyne) | ? |

The history below shows how the list got here.

The recurring libre picks reached for across past projects, kept here as
a starting shortlist rather than starting the license/pairing search from
zero each time: League Gothic, Avara, Gentium, Cormorant Garamond, Libre
Franklin, Libre Clarendon, League Mono, Space Mono, Space Grotesk, Work
Sans. This list is a personal snapshot, last revisited ~2018 — expect it
to get pruned and added to as preferences move on; see NOTES.md.

Added 2026-09-02, from the AY26 lecture decks: **Overpass** (OFL, the
workhorse across every 2026 deck), **Pilowlava** (Velvetyne, OFL — display),
**PicNic** (Velvetyne, display).

Added 2026-10-15, from taste-translator: **Fraunces** (Undercase Type, OFL —
a soft, wonky old-style serif with an optical-size axis), weight axis only,
for titles and the wordmark over the system-sans body.

Added 2026-11-03, from Wjord's Pages site: **Bricolage Grotesque** (Atelier
Triay, OFL — a grotesque with an optical-size axis that turns quirky at
display sizes), weights 400–800, for the wordmark and headings over the
system-sans body. Self-hosted as the Latin-subset variable woff2 (~77 KB).

PicNic carries a flag the others don't. It is published under Velvetyne's
**CUTE** license (Conditions d'utilisations typographiques engageantes), not
the OFL — an ethical-use license with conditions on who may use the font,
rather than an unrestricted libre one. That is not a reason to avoid it, and
the politics are probably congenial, but it is a different category from the
rest of this roster, where "the constant is the license" has meant OFL. Read
the CUTE terms before PicNic goes into anything shared or client-facing.

Added 2026-12-09, from a family photo book, his picks: **Instrument Sans**
and **Instrument Serif** (Rodrigo Fuenzalida, OFL).

Friz Quadrata, a longtime personal pick, deliberately stays off this
list — it's proprietary, so it can't be self-hosted or shared across
projects the way the open/libre rule above requires. Kept as an
occasional personal choice outside the shared kit.

## Typography: typographer's marks everywhere

**Curly quotes and real apostrophes in every piece of text people read:**
pages, labels, menu options, captions, slides, print. Write ’ and “ ” in
the source; never ship ' or " as punctuation in prose. (Kristian, 2026-11-28:
"Use typographers apostrophes and quotes please.") Code, comments,
attribute syntax and data keys keep straight marks; they aren't read as
prose.

Where the text comes from someone else's data (an are.na channel, a Notion
field, a wiki), set the marks as it's shown or built, and leave the source
as typed. Bjook does it at build; Wjall does it in the player
(`src/lib/typography.ts`: `'90s` takes an apostrophe, `...` becomes an
ellipsis).

## Typography: rotation as an accent

Type (and occasionally other elements) rotated a few degrees off
horizontal — typically 7–12deg — is a recurring personal trope, used as a
deliberate accent on a specific element: a stamp, a callout, a heading.
Not yet wired into `kit.css` as a reusable utility; see `.tilt` there for
the starting point.

Two sizes of it, from onething (2026-10-07) and oblique:

- **The accent tilt, 7–12deg,** stays for the one loud thing: onething's
  "✓ Done" stamp (8deg) and its stack-complete sticker (−8deg).
- **The pile tilt, 1.5–4deg,** makes a set of cards read as a deck or a pile
  of notes. Random per card, alternating sides so neighbors never line up,
  fixed for the card's life. The card being read gets about a third of its
  tilt — enough to belong to the pile, straight enough to read. Pivot the
  tilt near whatever must stay put (onething: `transform-origin: 25% 0`, by
  the tabs). oblique's single card runs wider (±7deg) because nothing is
  stacked behind it. On a slide the pile only grows: every card keeps its
  full tilt, earlier cards stay visible, and nothing straightens for
  reading, because each card holds a word or an image rather than a
  paragraph. On the web the cards come off the pile, so the one being read
  straightens.

**Stickers** are the one place a non-rectangular shape is at home: content
that floats, like the quote card. onething's is a 24-point burst in
`--color-accent` with a 2px ink outline, `--color-bg` text (4.78:1), pressed
state inverting to ink like any button. The ink outline on pink is 2.87:1, so
it is decoration — the pink-on-ground edge (4.78:1) is what carries the shape.

**State marks take ink before a second hue.** onething marks done in pink
and skipped in `--color-text` (tab, footer key). One accent holds; the other
state is told apart by shape and side (left/right, matching its button), not
by a new color.

## Typography: baseline grid, not a ratio scale

**A starting place, not the one true scale.** No single type scale is
right for everything. The baseline grid below is where a project starts,
and it should be easy to change project by project and app by app.
Decided 2026-11-24; the bigger question is open in NOTES.md.

`kit.css`'s `--text-*` / `--leading-*` tokens are a vertical-rhythm
baseline grid (Bringhurst, *The Elements of Typographic Style*; Lupton,
*Thinking with Type*), not a modular ratio scale.
The grid comes first: line-heights are even multiples of a 6px (0.375rem)
base unit — 18px, 24px, 30px, 36px, 42px, 54px. Font-sizes are then chosen
to pair with those rungs, snapping to whichever rung gives a comfortable
ratio at that size, rather than being generated by applying a fixed ratio
to the font-size itself.

The font-size/line-height ratio shrinks as size goes up — small text needs
proportionally more leading to stay readable, large display type needs
less (1.5 at `--text-2xs`/12px down to 1.13 at `--text-3xl`/48px). Because
of that, the ratio doesn't decrease smoothly step to step — two sizes can
share a line-height rung (`--text-base` and `--text-md` both use
`--leading-md`/24px), so the ratio dips within a shared rung, then jumps
back up when a step moves to the next rung. That sawtooth is expected
baseline-grid behavior, not a bug in the scale.

`--text-base` (1rem/16px) pairs with `--leading-base` (1.5rem/24px, ratio
1.5) — body copy at exactly the WCAG 1.4.12 recommended line-height, not a
coincidence, a constraint that shaped where the base step landed.

Every value is in rem, which is what makes "change everything together"
actually work: a project can nudge the whole scale by changing the root
font-size (e.g. a gentle bump at the `55rem` desktop breakpoint) without
touching a single `--text-*`/`--leading-*` value, because every step is
relative to the same root. `kit.css` doesn't set a root font-size itself —
it inherits the browser default (respects user zoom/settings) — this is a
technique to reach for per-project, not a default the kit imposes.

**Fluid type is an allowed trade.** A `clamp()` font-size (rem min, rem
max, `rem + vw` in between) slides through off-grid sizes as the viewport
grows, so it breaks the rhythm between its endpoints. That’s acceptable
when it replaces a per-breakpoint stack of overrides — efficiency over
forcing the grid (“do more with less”). Keep both endpoints in rem, ideally
on scale rungs, so text still honors user zoom and font-size settings
(WCAG 1.4.4); never use a bare `vw` size. First used on a.wjerk.shop
(2026-09-27): four headline/blurb sizes, each ramping from a 20rem to a
55rem viewport.

Two existing utilities, `.label-upper` (0.8125rem) and `.caption-muted`
(0.875rem), already matched a scale rung exactly once the grid existed
(`--text-xs` and `--text-sm`) — evidence the grid fits values already
shipping, not just a new invention. They're wired to the tokens now.
`.panel-header`'s `1.25rem` doesn't land on a rung (between `--text-md`
1.125rem and `--text-lg` 1.375rem) — left alone rather than silently
resized, but worth a deliberate call later on which rung it should snap
to.

Sources: Robert Bringhurst, *The Elements of Typographic Style*, and Ellen
Lupton, *Thinking with Type*, for the grid itself: leading on even multiples
of a base unit, sizes chosen to pair with the rungs. Tim Brown,
["More Meaningful Typography"](https://alistapart.com/article/more-meaningful-typography/)
(A List Apart) and
[*Flexible Typesetting*](https://abookapart.com/products/flexible-typesetting.html)
(A Book Apart), for type that responds fluidly to its container instead of
jumping at a breakpoint: the `clamp()` ramps above.

## Dark mode

The palette is settled and measured. It needs no new colors: the dark
pairing is the same brown scale with its ends swapped. `--brown-9` is the
ground, `--brown-0` the text. Pink stays the one accent, at `--pink-3`
rather than the light mode's `--pink-5`. A project with a different accent
takes that hue's dark set from "Color: pink is the home accent" (Accent
sets), and must override both modes.

Measured against `--brown-9`:

| Token | Role | Ratio |
|---|---|---|
| `--brown-0` | primary text | 18.81:1 |
| `--brown-3` | secondary, captions | 10.49:1 |
| `--pink-3` | accent | 8.80:1 |
| `--brown-4` | tertiary, hints | 7.06:1 |

`--brown-4` is the floor. `--brown-5` drops to 4.36:1 — that fails AAA and
fails AA for normal text. It reads as a usable gray on screen and isn't
one. Nothing dimmer than brown-4 carries text a reader has to read.

The ground is `--brown-9`, not black. Black loses the warmth the light mode
is built on.

The semantic layer maps straight across, so wiring this up is a token flip
and not a rewrite:

| Semantic token | Light | Dark |
|---|---|---|
| `--color-bg` | `--wjerk-white` | `--brown-9` |
| `--color-text` | `--wjerk-black` | `--brown-0` |
| `--color-text-muted` | `--gray-6` | `--brown-3` |
| `--color-text-subtle` | `--gray-6` | `--brown-4` |
| `--color-accent` | `--pink-5` | `--pink-3` |
| `--color-accent-hover` | `--pink-6` | `--pink-2` |
| `--color-success` | `--green-6` | `--green-3` |
| `--color-warning` | `--yellow-6` | `--yellow-3` |
| `--color-danger` | `--red-6` | `--red-3` |
| `--color-info` | `--dark-gray-6` | `--dark-gray-3` |
| `--color-*-bg` (status panels) | step 0 of each family | step 8 of each family |
| `--color-accent-subtle` | `--pink-0` | `--pink-8` (text on it 15.37:1) |

Light mode has two text tiers, not three: `--color-text-subtle` equals
`--color-text-muted` (`gray-6`) and only splits from it in dark. Don't design a
three-step text hierarchy that only exists at night.

Status colors follow the text's logic (added 2026-09-11): in the dark they
flip to the light end of their own hue. On `--brown-9` they measure 9.98–10.76:1
(`red-3` lowest), and 8.8–9.5:1 on their step-8 panels — AAA throughout.
`--pink-2` for the pressed accent is 11.07:1, and `--brown-9` on it the same.

**Shipped in `kit.css` (2026-10-26).** One block, written twice: once under
`prefers-color-scheme: dark`, once for `data-theme="dark"`. So it follows the
system setting, and `data-theme` on `<html>` overrides it either way. A page
with hard-coded light colors that isn't ready for dark sets
`data-theme="light"` and stays light. Both selectors sit inside `:where()`, which
keeps them at plain `:root` weight: a project's own token overrides, loaded
after the kit, still win in dark mode. Projects that import the kit into a
Tailwind `layer(base)` win regardless. Before this, four projects (wjeather,
wjorth, taste-translator, fridgechef) each carried their own copy of the flip.
`scripts/contrast.py` now reads the dark block from `kit.css` rather than
keeping its own list, and checks text on `--color-accent-subtle` and each
status color on its panel in both modes (all AAA in dark). `showcase.html`
computes its contrast badges from the rendered colors, so they're right in
both modes.

First built and contrast-checked for the chair-ness exhibition slideshow
(`~/Code/chair-ness`), projected dark in a gallery.

First shipped in a web app in wjeather (2026-09-10): a `prefers-color-scheme:
dark` block in the project's own CSS flipping exactly these tokens, `kit.css`
untouched. The mapping held. Tints behind text in dark mode are steps 7–9 —
see "Color: tints behind text".

A manual light/dark toggle on top of that (wjorth, 2026-10-08): save the
choice under the project's own `localStorage` key and set `data-theme` on
`<html>` from a small inline script in the document head, before anything
paints. Setting it from a component after the page loads flashes the other
theme on every full page load. The toggle component only reads the attribute
back and changes it. With no saved choice there is no attribute and the
`prefers-color-scheme` block decides.

## The `[hidden]` reset

`kit.css` restores the `hidden` attribute:

```css
[hidden]:not([hidden='until-found']) { display: none !important; }
```

It needs `!important` and it needs to be in the kit. The browser's own
`[hidden] { display: none }` lives in the UA stylesheet, which loses to *any*
author rule that sets `display`, at any specificity — so writing
`.chips { display: flex }` silently defeats `el.hidden = true` with no error
anywhere. Found in di200-fieldnotes 2026-09-16, where it had shipped a live bug:
the "Add photo" button stayed on screen beside the image preview because
`.photo { display: block }` outranked the attribute.

Plain `[hidden] { display: none }` in the kit is not enough — a project's own
stylesheet loads after and wins on source order. `until-found` is exempt because
the browser reveals it on find-in-page and needs it rendered.

Audited across every project holding kit tokens before this shipped: nothing
else uses the attribute at all (the Svelte projects use `{#if}`, the decks are
static), so the rule could not change any existing rendering.

## Naming

Token names are already being hand-standardized across projects before
this doc existed — oblique independently uses `--color-accent`,
`--color-text`, `--color-bg`, and a distinct `--color-frame` for its
decorative thick border. `kit.css` adopts exactly this naming rather than
inventing a new scheme.

## Color: tints behind text

When a tint sits behind text or a data line — bands, fills, highlighted
rows — the budget, measured 2026-09-10:

- **Light:** steps 0–2 of every scale pass against the kit's text,
  `--wjerk-black` (≥7.8:1, weakest on `pink-2`), `--gray-6` labels (≥5.2) and
  a `--pink-5` line (≥3.1 on every tint but pink's own; weakest `red-2`). Step 3
  fails — `blue-3` drops labels to 4.05 and the pink line to 2.71.
  That pink figure is for a *line*. Pink-5 as small *text* fails on the
  paper tints: 4.29:1 on `white-3`, 4.11:1 on `white-4` (Wjord, 2026-11-03).
  Keep pink text on the ground (4.78:1), or frame the panel with rules
  instead of a fill.
- **Dark:** steps 7–9 pass against `--brown-0`, `--brown-3` and a `--pink-3`
  line (weakest, `yellow-7`: 11.59 / 6.47; the pink line ≥5.4 on any step 7–9).

Contrast isn't the only test. Pale tints crowd each other, so check
distinctness too — OKLab distance ×100; under ~5 reads as the same color.
What the scales look like on screen, not by name:

- **Purple read pink** at steps 0–2 — close enough to be mistaken for the
  accent — until 2026-09-11, when the scale moved from hue ~336° to 315° at
  the same lightness and muted chroma. Step 2 now sits 5.7 from `pink-1` and
  5.1 from `cornflower-2`. Still a gray-purple, not a violet; still worth a
  look beside pink.
- **Green reads olive;** `green-6` reads as more brown. `green-5` is the most
  visibly green step that still holds 3:1 as a line on every pale tint
  wjeather uses.
- **Blue is a teal-gray;** `blue-0` is near-white.
- **Warm gray, peach and pale brown** (`gray-1`, `orange-0`, `brown-1`) sit
  within ~3 of each other — effectively one color.

Blend tints `in oklab`. `oklch` takes the hue arc: yellow → purple passes
through orange, too near the pink.

**Ledger rows** (Wjorth, 2026-09-24) — the first table-row tints:

- **Zebra stripe:** `white-4` on the `white-0` ground (5.5 apart, just past
  "same color"), `brown-8` on `brown-9` in dark (8.0). One paper stock
  creamier, so a stripe reads as ruled ledger paper, not a gray band. Text
  on the light stripe: `--wjerk-black` 11.8:1, `gray-6` 6.3, `red-6` 6.8,
  `green-6` 6.1. `white-3` (4.1 apart) was too faint to guide the eye.
- **Row needing attention** (e.g. uncategorized): `--color-accent-subtle`
  (`pink-0` / `pink-8`), replacing the stripe, plus a 3px `--color-accent`
  rule on the row's first cell, so the flag isn't carried by a fill alone.
  Rule on tint: 3.6:1 light, 7.2:1 dark (3:1 needed for non-text). Every
  row's first cell carries the rule's width transparently so columns don't
  shift. 9.6 apart from the stripe (8.4 dark), so the two never blur.

**Kind tints for cards** (sentence-a-day's TiddlyWiki river, 2026-10-23) —
the first categorical card fills, after Rec League's per-person card colors:

- **Step 2, not 0–1.** Steps 1 sit only 5–8 from the `white-0` ground, so
  a card barely registers. Step 2 sits 10–19 away.
- **About five step-2 tints stay apart.** Best five: cornflower, yellow,
  orange, gray, pink (≥7.1 from each other). A sixth drops the minimum
  to 5.2. Blue/gray, orange/red and yellow/goldenrod sit within ~2.5 of
  each other, so each pair counts as one color.
- **No pink card.** `pink-5` on `pink-2` is 2.76:1, so the accent (links,
  focus) fails on it. The accent stays the accent.
- **Color what was brought in; leave your own work on the ground.** Most
  cards stay uncolored, and a tint means "someone else's words" (`yellow-2`),
  "a thing" (`cornflower-2`) or "a person" (`orange-2`).
- **On those three tints:** `--wjerk-black` 9.4–10.1:1, link
  `#355188` 5.1–5.4, `gray`-family muted text 5.1–5.4, `pink-5` 3.3–3.5
  (fills and focus rings only), same-hue step-7 label ink ~8.6.
- **Bands inside the card go one step darker, in the card's own hue**
  (step 3: header strips such as "Inbound" and table key cells). Neutral
  bands clash with the tint. Step 3 sits ~8 from step 2 and carries text at
  7.3–7.6:1, but links only at 3.9–4.1:1, so use it under plain text only.
- **The kind is also written** as a small uppercase label in that step-7
  ink, so color never carries it alone.
- **Only where cards sit side by side.** A one-item-per-page site gains
  nothing from a page tint; a label in the top matter does that job.
- **Four is the ceiling.** Definitions split off from quotes into `gray-2`
  (a definition is often your own writing, so "someone else's words" did not
  fit it). With yellow, cornflower and orange that is every step-2 hue that
  stays ≥7.1 apart. Purple was tried: `purple-2` sits 5.1 from
  `cornflower-2`, so it was dropped. On `gray-3` bands the muted text tone
  falls to 4.0:1; keep those bands to the main text color (7.5:1).
- **A second distinction goes on a second channel.** Raw versus worked-up
  material is marked by a dashed card edge, not a fourth tint: a raw quote
  is yellow and dashed. One idea per channel, as in "Data on screen".
- **A grid of categories can carry the same tints** (bjornpaedia's homepage
  doors): your own kinds on the ground, the collection doors tinted and
  ordered last so they form one band. Muted text on the tints is 5.1–5.4:1.

## Using the kit with Tailwind (v4)

First done in wjeather (SvelteKit + Tailwind 4, 2026-09-10). `kit.css` stays a
verbatim copy; the project's own CSS maps it in:

```css
@import 'tailwindcss';
@import '../lib/kit.css' layer(base); /* layered, so utilities still win */

@theme {
  --color-*: initial;  --text-*: initial;  --font-*: initial;  --breakpoint-*: initial;
  --breakpoint-tablet: 40rem;  --breakpoint-desktop: 55rem;
  --container-tablet: 40rem;   --container-desktop: 55rem; /* @tablet: / @desktop: */
  --spacing: 0.375rem;         /* p-4 = 24px: spacing on the 6px rhythm */
}

@theme inline reference {
  --color-bg: var(--color-bg);  --color-text: var(--color-text); /* …every semantic token */
  --text-base: var(--text-base);  --text-base--line-height: var(--leading-base); /* …every rung */
}
```

- Clearing Tailwind's defaults leaves only kit colors, type rungs and the two
  breakpoints as utilities — the handful-of-tokens rule, enforced by the build.
- `inline reference` makes utilities point straight at the kit's variables
  (`.bg-bg { background-color: var(--color-bg) }`) without Tailwind emitting a
  second, self-referencing copy of them.
- Unlayered, `kit.css` would beat every utility. Importing it into
  `layer(base)` is what lets `text-xl` override the kit's `h1`.
- Project-only tokens (a display size, data colors) live in the project's CSS
  beside the mapping, each with its measured contrast in a comment.
- **`kit.css`'s component classes are global, so a Svelte component's own
  `.panel`, `.panel-header`, `.btn` or `.tag` picks them up as well.** Scoped
  styles win on the properties they set, but whatever they leave alone —
  padding, a `border-bottom` — leaks in from the kit. taste-translator's
  explorations dialog grew an extra rule and a 2rem indent this way
  (2026-10-15). Either use the kit class on purpose or give the component a
  name the kit doesn't use (`.picker`, `.picker-header`).
- **Self-hosting an OFL face through Fontsource counts as self-hosted.**
  `npm i -D @fontsource-variable/<face>` and `@import` it in the app CSS: Vite
  bundles the woff2 into the build, so no third-party request and the license
  ships in `node_modules`. Quicker than hand-copying files into `static/fonts`
  as wjeather does, and it replaces a Google Fonts `<link>` one-for-one.
- **Next.js works the same way** (Wjaffle, `~/Code/fridgechef`, 2026-11-06):
  the identical `@import "./kit.css" layer(base)` + `@theme` mapping in
  `app/globals.css`, Tailwind 4 through PostCSS. `next/font/google` counts as
  self-hosted too — it downloads the OFL face at build time and serves it from
  the app's own origin. Put the font's `variable` class on `<html>`, not
  `<body>`, so a `:root { --font-display: … }` override can see it.
- **The kit's `p` and heading margins beat Preflight.** Both sit in
  `layer(base)` and the kit loads second, so every `<p>` gets a 1.5rem bottom
  margin that a stock Tailwind page never had. Inside `space-y-*` the utility
  wins anyway; anywhere else, add `m-0` (or a deliberate `mb-*`). Converting
  an existing Tailwind page, check every `<p>` and `<h*>`.

## Using the kit in a TiddlyWiki static site

First done in bjornpaedia (2026-10-04). TiddlyWiki's own stylesheet is built
from a *palette*, not from CSS variables, so the kit goes in at two levels:

- **The palette holds the literals.** A palette tiddler
  (`$:/palettes/Wjerk`, type `application/x-tiddler-dictionary`) carries the
  kit hex values: `background` = `--wjerk-white`, `foreground` =
  `--wjerk-black`, `primary` = `--cornflower-6` (link color, 7.38:1 on the
  White), `wjerk-accent` = `--pink-5` (read as `--color-accent`, so focus rings,
  nav hover and the pill stay pink while links are blue), `muted-foreground` =
  `--gray-6`, table header = `--white-4`. Literals, not `var(--…)`, because
  TiddlyWiki does color math on palette values (tag pills, contrast).
- **A stylesheet tiddler exposes them as kit tokens.** `Wjerk Tokens` (tagged
  `$:/tags/Stylesheet`) writes `--color-bg: <<color background>>;` and so on,
  so the project's own CSS uses `var(--color-*)` and the hex lives in one
  place. Gotcha: TiddlyWiki wikitext turns `--` into an en-dash, which
  silently breaks every custom-property name — start that tiddler with
  `\rules except dash`. The same goes for any other wikitext
  tiddler that writes `var(--…)` (the static CSS template needed it too).
- Don't paste all of `kit.css`: its element resets (`h1`, `p`, `a`…) fight the
  vanilla theme. Tokens only.

What the migration found, kept as rules:

- **A stock palette is a hidden default.** The wiki's active palette was the
  stock ContrastLight (white ground, pure `#00f` links) — the same "blue only
  ever appeared as an undecided default" case as the accent rule.
- **Links are `cornflower-6`, not pink — a deliberate choice, not the old
  default.** It is 7.38:1 on the White and still 6.35:1 on `white-4`, where
  `pink-5` falls to 4.11:1. A long list of pink links also drowned the accent;
  with blue doing "goes somewhere", pink does interaction (nav hover, focus
  ring, pill) and "not written yet". `cornflower-5` fails AA (4.44:1).
- **Inline links get an underline.** Neither pink-5 (2.87:1) nor cornflower-6
  (1.86:1) is 3:1 against the ink, so color alone is not a sufficient cue
  (WCAG 1.4.1).
- **Missing ("TBA") links: `pink-6` text on a `pink-0` tint, 5.57:1.** Pale
  pink text alone fails (`pink-4` 2.94:1, `pink-3` 2.18:1), and the old
  `opacity: .6` suffix was 2.53:1 — so the pale pink is a *tint behind*
  darker pink text, not the text color.
- **Header nav uses the divider-grid pattern** (see "Structure: rules, not
  chrome"): container background = line color, `gap: 1px`, cells = ground.
  It replaced about 40 lines of `:nth-child` border-borrowing across two
  breakpoints. Hover/focus are the accent fill with White text, matching
  a.wjerk.shop's header nav (white on `pink-5`, 4.78:1), with the focus ring
  drawn inside the block (`outline-offset: -0.5rem`) so it isn't cut off at
  the screen edge.
- **A pill with white text on `#ccc` was 1.61:1.** The word-count pill is now
  `--color-text` on `--color-accent-subtle` (`pink-0`), 10.44:1.
- **Pair paddings are a bug class.** The sidebar lost its left gutter because
  two columns each owned one side of the gap. Use one `gap`, or a shared
  token (`--frame-pad`: 14px, 42px from 960px, mirroring the vanilla theme's
  card padding) for every element that has to bleed to, or align with, the
  card edge.
- **A homepage offers doors, not an index of everything** (bjornpaedia,
  2026-10-08). 1,900 pages listed alphabetically put 194 date-stamped journal
  rows first. The homepage is now a table of contents: a dozen "doors", each
  a tag with its page count, in the same divider-grid as the header nav
  (name left in bold, count right in `--color-text-muted`, 7.34:1; hover and
  focus are the accent fill). Two per row on a phone, four from 40rem. The
  full list is still in the page but folded away until someone searches or
  asks for it, and it shows in full with scripts off. No page is unpublished
  by this; only what a visitor sees first changes.
  Above the doors sits a "Start here" row of about five pages, titles at
  1.25rem bold with one sentence each; under each door name is one sentence in
  the muted tone. Both sections get the muted heading strip already used for
  Inbound/Outbound. Every sentence is the page's own `description` field,
  written once and shown both here and as the Summary on the page itself.
- **One palette entry, several backgrounds.** A TiddlyWiki palette color can
  be used by the theme on more than one ground, so check each place it lands
  (2026-10-06). `sidebar-controls-foreground-hover` was set to the background
  color, which made the page-control icons vanish on hover; it and
  `tiddler-controls-foreground-hover` (was `#ddd`, 1.28:1) are now
  `wjerk-accent` (`pink-5`, 4.78:1). `tiddler-controls-foreground-selected`
  is `green-4` (`#89A271`; it was the stock palette's `#8ca573`, snapped to
  the kit 2026-10-08) that works as editor-toolbar icons on ink buttons
  (5.18:1) but is 2.65:1 on the White, so the project CSS overrides the
  selected icon on the ground to `pink-6` (7.33:1), the selected editor
  button's icon to the White on cornflower (7.38:1), and the hovered editor
  button's icon to ink on green (5.18:1). `pink-6` on the ink buttons is
  1.87:1 — don't put it there.

## Color: the original Wjerk palette

The palette the work used before `kit.css` existed — named for OOKB, and the
Wjerk palette now. It lives as the "OOKB Palette" color styles in Figma (the
AY26 Lectures and Presentations file, also published as a library the decks
pull from); the styles keep the old name so the decks don't break. White and
Black are also kit tokens now, `--wjerk-white` and `--wjerk-black`, and the
kit's ground and text. An earlier web version, as LESS variables (below
the table), has the same hues a step apart (its pink, #EC4079, is brighter
than the Figma #DB4F7A). Recorded 2026-09-11 from the styles themselves,
not eyeballed. "On White" is contrast against Wjerk White; ΔE is OKLab distance
×100 to the nearest kit token (under ~5 reads as the same color).

| Wjerk | Hex | Nearest kit | ΔE | On White |
|---|---|---|---|---|
| Black | #2D2826 | brown-7 | 4.0 | 13.73 |
| White | #F8FAE7 | light-gray-0 | 1.1 | — |
| Brown | #3C3634 | brown-7 | 1.7 | 11.20 |
| Dark Gray | #616767 | dark-gray-5 | 5.1 | 5.44 |
| Med Gray | #858479 | brown-5 | 5.2 | 3.56 |
| Pink | #DB4F7A | pink-4 | 6.1 | 3.66 |
| Red | #9F5B59 | orange-5 | 3.2 | 4.82 |
| Orange | #B97868 | orange-4 | 4.7 | 3.33 |
| Yellow | #C5C071 | yellow-3 | 0.4 | 1.78 |
| Golden Rod | #CBAA46 | yellow-3 | 5.6 | 2.11 |
| Light Green Gray | #C5D3BD | light-gray-2 | 2.5 | 1.48 |
| Green | #91A478 | green-4 | 1.6 | 2.55 |
| Dark Green | #6A8472 | light-gray-5 | 3.1 | 3.84 |
| Light Blue | #A1B2B1 | blue-3 | 4.0 | 2.08 |
| Cornflower | #627FBB | blue-5 | 10.2 | 3.76 |
| Dark Cornflower | #3E5F9A | blue-6 | 11.0 | 5.99 |
| Navy | #2C416B | blue-7 | 9.5 | 9.55 |
| Purple | #A38DA1 | purple-4 | 1.9 | 2.88 |
| Purple Gray | #777783 | dark-gray-5 | 2.5 | 4.17 |

Plus a **YGB Gradient**: Yellow #C5C071 → Green #91A478 (at 51%) → #92A9A7.

The earlier web version, as LESS variables (a.wjerk.shop era; also the
palette in the 2016 `color-documentation` experiment):

```less
@ookb-pink:      rgba(236,64,121,1);   @ookb-red:    rgba(183,80,81,1);
@ookb-brown:     rgba(47,41,38,1);     @ookb-orange: rgba(195,115,99,1);
@ookb-gray:      rgba(132,132,120,1);  @ookb-yellow: rgba(197,192,101,1);
@ookb-darkgray:  rgba(96,103,103,1);   @ookb-green:  rgba(140,165,115,1);
@ookb-lightgray: rgba(194,211,186,1);  @ookb-blue:   rgba(157,178,176,1);
                                       @ookb-purple: rgba(174,139,164,1);
```

**Every one is a kit token at its exact value** (since 2026-10-19):
`--wjerk-` plus the name in kebab case — `--wjerk-med-gray`, `--wjerk-pink`,
`--wjerk-dark-cornflower`, and so on; White and Black stay `--wjerk-white` /
`--wjerk-black`. The ramps are the tint system; these are the originals,
usable as themselves rather than as "nearest step." Reach for the original
when the color *is* the identity (a ground, a fill, a mark); reach for a ramp
step when you need a tint, a hover, or a guaranteed contrast step. The
"Nearest kit" column above is a lookup, not a replacement.

What it says about the kit:

- **The kit grew from it.** Yellow is `yellow-3` almost exactly (0.4), Green
  is `green-4`, Brown is `brown-7`, and Wjerk White is effectively the kit's
  pale ground. The kit's scales are Wjerk's hues run through ten lightness
  steps.
- **The blues didn't make it.** Cornflower, Dark Cornflower and Navy are true
  blues (hue ~262°); the kit's "blue" scale is a teal-gray (~190°), 9.5–11
  away. Golden Rod had no kit match either. **Added back 2026-09-11** as the
  `cornflower` and `goldenrod` scales, on the kit's shared lightness grid
  (0.975 → 0.12) with the green scale's chroma shape. The originals fall
  between grid steps, so each lands near one rather than on it: Cornflower ≈
  `cornflower-5` (ΔE 4.1), Dark Cornflower ≈ `-6` (4.9), Navy ≈ `-7` (5.9),
  Golden Rod ≈ `goldenrod-3` (4.3). Steps 0–2 and 7–9 of both pass the tint
  budget; `-6` and `-7` of both pass as text on `--gray-0` (7.3, 11.9).
  `cornflower-2` also gives the pale range a blue that's distinct from the
  teal (6.1 from `blue-2`).
- **Purple Gray came back too**, later the same day, as the `purple-gray`
  scale: hue 286 at about twice the gray scale's chroma — a gray that leans
  purple, with the original landing on `purple-gray-5` (ΔE 2.2). It is the
  night-time twin of the warm gray: wjeather uses `gray-1` for cloud by day
  and `purple-gray-1` by night (`gray-8` / `purple-gray-8` in the dark), close
  enough to read as siblings (ΔE 4.2) and clear of the night sky and the rain.
- **The original pink is softer.** Wjerk Pink (#DB4F7A, OKLCH chroma 0.178) is
  a dustier pink than the kit's old `pink-5` (0.226). At 3.66:1 on White it was
  never a body-text color — and never used as one: pink was for big display
  type and accents, where 3:1 (AA large text and graphics) is the bar.
  **Since 2026-09-11 the kit's pink scale is rebuilt at that chroma** — same
  lightness and hue per step, dustier throughout. The original sits between
  `pink-4` and `pink-5`, and `pink-5` still carries small text (4.78:1).
- **It's a fill palette, made for light type on top.** It grew out of slide
  deck designs and a personal webpage: the colors were backgrounds, with
  White type reversed out of them. `kit.css` building ten tints per hue is
  the same idea taken further. Read the "On White" column both ways — it is
  also White type on that fill. Black, Brown, Navy, Dark Cornflower, Dark Gray
  and Red carry White body text (≥4.5); Pink, Orange, Med Gray, Dark Green,
  Cornflower and Purple Gray carry White display type (≥3, AA large text);
  the pale ones (Yellow, Golden Rod, Light Green Gray, Green, Light Blue,
  Purple) need dark type.
- **Wjerk Purple was already mauve** (hue 329°), so "purple reads pink" is
  partly inherited — a muted, muddled gray-purple, meant to lean blue. The
  kit then drifted pinker still (~336°); since 2026-09-11 it sits at 315°,
  bluer than the original, as intended.
