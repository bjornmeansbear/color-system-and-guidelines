# Design rules

Personal layout, color, and typography rules — the "why" behind `kit.css`.
Extracted from what's actually shipped in onething, a.wjerk.shop,
bjornpaedia, and oblique, plus direct answers where code alone couldn't
say why. This document changes as the kit changes — rename, restructure,
and rewrite sections freely as more projects get folded in (ookb.co,
oblique.ookb.co, wjerk.shop, whatever's next). Nothing here is precious.

## Ethos: do more with less

The governing instinct behind every rule below: solid rules instead of
shadows, kit tokens instead of made-up colors, and color that grows with
the project. Start with one accent (the home pink, or navy) carrying links
and focus; as a project gets more complex, lean into the whole Wjerk palette
for objects, labels, stamps and data, since the family of colors seen again
and again is part of the identity (see "Signatures"). Restraint is the
style: in the number of moves, not in ambition.

Same instinct as the `bjorn-voice` skill's writing rules — compress,
don't shrink; cut color that does no conceptual work. One ethos, two
mediums.

**Reuse collected materials first.** If I'm making something and can reuse
what's already collected (the stack of one-sided paper in the office, the
offcuts, the old stock), that comes before anything new. It's a win and a
climate design goal. (2026-11-26)

**Why this system exists.** To build a design intelligence: as much of my
starting-place taste built into the tools as possible, so the first draft
already starts where I would. It's also the conceptual-art idea that the
rules for the system can be the work, not only the outputs. *A Library*'s
essay: "I wrote the rules, and the rules made the pages." (2026-11-26)

## Decisions: measured, ruled, or asked

Every design decision an agent makes in this system is one of three kinds,
and it says which. **Measured**: a number from a script, quoted (a contrast
ratio from `scripts/contrast.py`). **Ruled**: a section of this file
settles it, and the section is named. **Judgement**: nothing measures or
rules it. Aesthetic judgements are not the agent's to make. They're marked
ASK ME, with two or three options inside the system, and the answer is
written back here so it becomes a rule.

Why: taste that isn't written down gets replaced by the model's defaults,
quietly, one reasonable-looking choice at a time. And a claim that isn't
measured gets eyeballed. The "muted" token that shipped at 4.35:1 (see
"Contrast") looked fine. The rule makes the gaps visible: each ASK ME marks
a place where this file doesn't yet say what he'd do. Pattern borrowed from
the brand-identity skill ("every claim is either measured by a script or
labelled as judgement") and motion-graphics' brand-intake ("write ASK ME
rather than guessing"), 2026-11-24.

Don't ask what a rule already settles. Too many questions is its own
failure.

## Tells: defaults nobody asked for

The worry behind every tell: a design the average decided.

A tell is a look the brief never asked for: the model's habit showing
through. Each one is a **question to ask**, not a ban. These are
guidelines, not immutable rules, and a tell with a real reason behind it
isn't a tell. (Glass and blur were left off for that reason: sometimes a
blur is right for a highlight.) The section each one points to says what
to do instead. Reviewed line by line 2026-11-24.

**From his own projects**

- **A whole UI theme dropped in** (Skeleton, Bootstrap, any component
  library's skin). *Why:* the fastest way to look finished. Never, apart
  from Tailwind mapped to kit tokens ("Using the kit with Tailwind (v4)").
- **Emoji and stock icon sets.** *Why:* free, instant meaning, and they
  bring colors no token controls. An AI and younger-person giveaway.
  Custom icons designed for specific things are fine ("Icons"). An icon
  earns its place when it helps understanding or wayfinding, never as
  decoration on every heading.
- **Colors from somewhere else.** Stock HTML defaults are fine when
  there's no reason to differ, except where they fail accessibility (the
  browser's placeholder gray, 4.35:1). With a reason to differ, use a
  Wjerk color that passes. The tell is a third-party theme's leftover
  color (Bjornpaedia's ContrastLight green), not browser defaults.
- **The kit on autopilot.** Cream ground, double frame, everything at
  defaults: "too much cream" (toreallyappreciatedesignyou). *Why:* the
  model learns the system and applies it as one more template. *Ask:* what
  in this project's content should push the kit somewhere? Things should
  go together without bland uniformity.
- **A highlight with no reason.** Part of the content colored or filled
  to give the piece visual interest: *A Library*'s black spines for the
  books about the commons. *Why:* "I wanted visual interest, but it didn't
  really seem to make sense once we were working on it." It's hard to say
  exactly what was missing (a je ne sais quoi); his own wording is still to
  come. *Ask:* does it
  answer what the piece is about? If not, find the accent in better
  material: a better quote, better supporting images. *The reason that
  passed* (2026-11-27): the books the essay talks about, as green spines,
  so the text and the shelf point at each other. "That's a good reason to
  mark something."
- **British spelling by default.** "Catalogue," "colour," "centred" in
  copy, comments and docs. *Why:* he writes in US English; *A Library*
  and its site had drifted into British spelling, and he had the whole
  repo converted (2026-11-27). *Ask:* does this project have its own
  reason for another spelling (a UK client, a quoted source, a title)?
  That reason comes from the project, never from habit. Other people's
  text keeps its own spelling: book titles, catalog data, quotes.
- **The shrink tell.** Inline font-size overrides to fit more text on a
  slide. *Why:* the model fits the script onto the slide instead of
  cutting it. Slides carry one aphorism, a prompt for what he's saying,
  and lean on images and graphics that show it ("Presentations: density,
  and the shrink tell").

**Standard AI defaults**

- **Made-up stats and proof.** "10k+ users," "Trusted by," logo walls,
  stock testimonials. Never. A number appears only if it can be looked up
  and cited right now.
- **Badges that claim something untrue.** "New," "Beta," "Popular" pills
  added for liveliness. Only when it's actually true and necessary.
- **Hollow button copy.** "Get started," "Unlock," "Seamless,"
  "Supercharge." Write what the button actually does (the `bjorn-voice`
  tells, in interface form).
- **Hover lift, glow, scale.** Less hover, not more ("Structure: rules,
  not chrome").
- **Everything fades up on scroll.** No motion unless it conveys meaning
  ("Motion").
- **A gradient for mood.** Only when it carries data or meaning, and then
  it's the preferred choice ("Structure").
- **Rounded cards with soft shadows everywhere.** Cards themselves are
  fine when the content makes sense as cards, as in oblique and onething.
  Those are square-cornered, and that's the preference: square corners,
  as little design as possible, to avoid the other tropes ("Structure":
  radius only on floating content and pills, shadows last).
- **Default blue (or purple) as the accent** ("Color: pink is the home
  accent").
- **Mid-gray "muted" text.** If it doesn't meet AA, it's off limits
  ("Contrast").
- **Tailwind's own palette** (`slate-500`, `blue-600`). Use Wjerk colors
  ("Using the kit with Tailwind (v4)").
- **Stock or placeholder photography.** Avoid where possible ("Images").
- **A skinny centered column with empty sides** ("Layout: mobile-first,
  the browser's own flexibility").
- **The centered hero** (huge headline, subhead, two buttons, a blurred
  color blob), **three or four equal feature cards** (icon, title, two
  lines), and **a numbered label over every heading** ("01 — FEATURES").
  Avoid. They look like every webpage ever made: not interesting, not
  special, not particularly thoughtful. *Ask:* what does this project
  show first, and how many things does it really have to say?
  Equal columns of mostly plain text are fine: a heading, a short
  paragraph and a link, each under a rule, with no icon and no boxed
  card. The tell is the decorated card, not the column count.
  (Wjavelength's home page, ruled 2026-11-24.)

## Scope note: the ookb.co / wjerk.shop family

Projects sit under two domain families — `ookb.co` (+ subdomains like
`oblique.ookb.co`) and `wjerk.shop` (+ subdomains like `a.wjerk.shop`,
`bjornpaedia.wjerk.shop`, `stuff.wjerk.shop`). The intent is modular: shared tokens/rules here,
each project free to pick its own typeface and emphasis on top. The old
`ookb.co` repo should get pulled down and checked against this doc too.

## Signatures: what makes it a Wjerk project

The projects are one aesthetic universe that keeps evolving. It should be
obvious that something is a Wjerk project **without** relying on the palette:
dark ink on warm cream is the ground everything stands on, not the identity.
The identity is a set of recurring moves (signatures) that travel from
project to project, each changing a little as it goes.

**Match the depth to the time.** A quick page gets the *five-minute
version*: the house default rolled out the same way every time (kit.css,
system stack, cream and ink, ink-ruled controls, a compact header beside the
content, the footer order and Elsewhere list, one signature). A project that
gets hours gets the *deep version*: find the content's metaphor, compose the
whole screen, try many things. Either way it should look like family.

**Avant-garde, and still intuitive.** The aim is work that looks ahead of the
average web, not like it, while staying obvious to use. The bridge between
the two is a novel metaphor that people already understand physically, plus
the whole screen used as one composition. Prime example: *wjeather*, where
the screen *is* the forecast: time runs down the page, temperature across
it, the current temperature set large over the line, the sky's color the
time of day. No widgets, no cards of numbers, and nobody needs instructions.

Signatures come from **designing, not arranging**: the visual language is
derived from a metaphor in the project's own content (a library has shelves,
planks, spines and shelf labels; a vote has stamps), and space is a material
(what bleeds to the edge, what's inset, what overlaps, what tilts). "Do more
with less" means restraint in the number of moves, not settling for the
average layout. When a bold idea is too much, shrink it to a smaller form of
the same metaphor; don't fall back on the generic. Try many things: the wild
versions that don't ship are how the better ones turn up, so keep each
attempt cheap enough to make the next.

**Use the space to reach the content.** When a screen is wide, spend the
width: put the tools beside the title rather than under it, so the real
content starts high on the first screen. Compose the whole layout so it's
interesting and beautiful, not a functional, austere default stack of UI.
Before adding a line or a box, see if the information can live in text
that's already there (the library's blurb doubles as the live description
of the filter).

**Make it from what's true.** Habits from *A Library* that Kristian says
are how he designs generally (draft, 2026-11-26, his words to come):
- Plan the whole, not the piece: a spread, not a page; a site, not a screen.
- Draw things to scale, from the data.
- Let numbers come from the data, and check every claim against it.
- Size things by measuring, not by eye: the running line fills the shelf
  exactly because the type was measured.
- Show the whole once, then walk it: the cover holds every book, the
  pages go through them.
- Nothing is only padding: a page or a space that has to exist gets a job.

**The rule:**
1. Every project uses at least two existing signatures, adapted to it rather
   than pasted in.
2. Every project tries to contribute one new signature, or a new version of
   an old one, and records it here with its source.
3. Before inventing a control, check the list (and the projects behind it).
   Name the source when borrowing.

**The signatures so far** (source project first):

- **The stamp.** Basteleur, uppercase, tilted about -8deg, a solid fill and a
  2px rule; lands with a quick scale-down. For the one loud action. *wjavelength*
  (yes/no votes) → *library* ("Show all the books", cream on navy) →
  *wjall* (PLAY, after the setup sentence; before a channel is named it's a
  dashed outline of itself, waiting to be inked) → *libreFontLibrary*'s
  review screen (NO in cream on red-7, MAYBE in ink on goldenrod, YES in cream on navy, SOURCE in ink on cornflower-2, over a card on a
  goldenrod pile: would I use this typeface?).
- **The tilted card on its pile.** A card in its own color, rotated about
  -1deg, with a cream card offset behind it instead of a drop shadow.
  The oldest of the signatures: it began in the lecture decks (Figma,
  AY26–AY27, and the 2021 ghost build before them), where each click lays
  another tilted card on the pile and the ones underneath stay in view, so
  the pile is the argument so far. *decks* → *oblique* (tilt) → *onething*
  (pile) → *wjavelength* (the vote page's deck of sets) → *library* (book
  card).
- **Objects keep their own paper and ink.** Things that stand for physical
  objects (book covers, spines, cards, stamps) keep fixed colors in dark mode,
  like the object would. *bjook* → *library*.
- **Drawn to scale.** Represent real objects at their real proportions (book
  spines from measured heights and thicknesses). *library*.
- **The plank.** A structural rule that runs wall to wall under inset content:
  padding stops the content, a clip on the outer box stops the decoration.
  *bjornmeansbook* → *library* (boards).
- **The label on the structure.** A small paper card fixed to the structure,
  carrying the caption, the way a library labels a shelf. Real-world
  conventions before UI conventions. *library* (shelf label).
- **Ink-ruled controls.** Inputs and buttons get a 2px ink rule on the ground,
  no radius, and invert when pressed. Hover changes color by default;
  movement only when the project's metaphor calls for it (something you'd
  pick up or pull out), not as decoration. *onething* (`.btn`).
- **The face named in itself.** A colophon sets each typeface's name in that
  face. *library*; see "Typography: the roster".
- **The linked list of elsewhere.** Where-else links as plain text grouped by
  kind, no icons. *kristian.bjornard.com* → *library* footer.
- **The palette at full breadth.** The Wjerk originals and their ramps,
  seen over and over across projects, are part of the identity; cream and
  ink are only the ground. A project carries several of them, not one
  accent: the library's spines use 33 tints, its stamp is cream on navy.
  Pick pairings from a drawn, contrast-checked lineup, and lean on the
  wjavelength vote results for which ones he likes. *library*, *wjavelength*.
- **The footer order.** Who / how it's made (honestly: hosting, weight,
  source, licenses) / where else / credits. *a.wjerk.shop* → *library*.

When a signature changes in a new project, update its entry: the list
records how each one has evolved, not just where it started.

## Open by default: the design commons and the family web

Every project gives something back and points at the others.

**The design commons, where it's possible and intellectually safe:**
- Say how it's made: a short "how it works" in plain words, and a colophon
  (typefaces named in themselves, hosting, sources of data and images).
- Open licenses, stated in the footer and in the repo: text and design
  CC BY-SA 4.0; code Apache 2.0 or AGPL-3.0 (wjeather), or public domain
  (wjavelength).
  Public source where the repo can be public.
- Share the data when it's ours to share (the library's book list is
  already a plain JSON file in a public repo; say so).
- **One source, many outputs** (CAPE: create anywhere, publish
  everywhere). The library's Notion data becomes the website, the open
  `library.json`, the printed book, its riso masters and the book's web
  page, each built from the same source by a script, never retyped.
- Give away the files to make the thing: *A Library*'s riso masters are
  on its page, so anyone with a riso can print one.
- Safe means: credit every source; say plainly what belongs to others
  ("the books, their titles and details belong to their authors and
  publishers"); never publish private fields, people's details or
  anything that came in confidence.

**The family web: every project links in and is linked to.**
- Each project's footer carries the "Elsewhere" list: grouped links to the
  studio, the index of projects, kristian.bjornard.com, teaching, writing,
  the color system, the archives.
- Launching a project isn't done until the hubs point back to it:
  kristian.bjornard.com's list, a.wjerk.shop's footer and index, and, if
  it's a case study, `a.wjerk.shop/connections.json` (its per-page
  Elsewhere block). Older projects get a link to the new one when they're
  next touched.
- Link generously between related projects in the body too, not only in
  footers: the more paths in, the more likely someone finds it and gets
  excited.
- **When two projects hold the same things, link the things, both ways.**
  The library's books and bjornpaedia's book and author pages: each book
  card says "My notes on bjornpaedia", each wiki page has a "Library" row.
  Match once, in one script, and write both directions from it
  (`library-links.py`, like `case-study-links.py` and
  `connections.json`), never by hand. Link only to what's published
  (2026-11-27).

## Structure: rules, not chrome

No gradients and no border-radius on *structural chrome* — panels,
buttons, dividers, the elements that frame content. Structure comes from
solid 1–2px borders and whitespace.

**Shadows are a last resort, not banned.** When two things need to read as
separate, reach first for a border, a ground change (a card fill against a
different page ground), whitespace, or an offset outline. A drop shadow is
fine when those genuinely do the job worse — e.g. oblique's strategy card,
a physical object lifted off the page. It should never be the default way to
separate a panel from the page, and never stand in for missing contrast.

The rule is about chrome, not about scale. It read "no radius at panel scale"
until 2026-09-02, which was wrong: the talk decks have always used large
rounded cards for quote slides, and those are content floating on an image,
not chrome framing a layout. Radius is fine on a floating content block at any
size. Small pill/tag elements (`border-radius: 999px`, see oblique) are the
other standing case.

Same logic covers a soft shadow on a *content image* that is deliberately
set on top of another image, to read as a physical object lying on it. Standing
case: the tilted poster over the MICA admissions tile on a.wjerk.shop's
homepage — a faint `1px 1px 5px rgba(0,0,0,.3)`, scoped to that one image.
Don't generalize it to panels or tiles.

**Divider grids: draw the lines with `gap`, not per-cell borders.** Give the
container the line color as its background, the cells the page background,
and `gap: 1px`. The gaps are the dividers, and they stay right however the
cells wrap — no `:nth-child` border-borrowing that has to be re-derived at
every breakpoint. Use flex (not grid) so a short last row grows to fill
instead of leaving a line-colored hole. First used for a.wjerk.shop's
header nav (2026-09-27).

**The surface tokens start equal to the ground.** `--color-surface` and
`--color-surface-2` both default to `--color-bg`: the kit has no elevation
ladder. Don't build a card hierarchy that assumes they differ. A project that
needs cards to read as sheets sets them on purpose, a deeper paper under them
(see "A canvas is a deeper paper", in "Data on screen").

Buttons and interactive elements show state by inverting foreground/
background on press, not by adding elevation or a hover-glow.

Choice chips follow the same logic: a real radio input under a pill label
(the pill case above), and the checked chip is inverted — text-color ground,
bg-color text — like a button held down. No accent fill for "selected";
the accent stays for focus rings and the one primary action. The input sits
invisible over the label, not `display: none`, so it keeps keyboard focus
and the focus ring can draw on the pill. Size the pill to a 44px touch
target (`--leading-sm` plus 13px padding top and bottom). First built in
di200-fieldnotes (2026-09-11).

A chip group can carry a free-text escape hatch: di200-fieldnotes picks a
student from the names already in the database and keeps a text box under it
for one that isn't. The *group* is what's required, so neither control may
carry `required` — a picked chip leaves the box legitimately empty, and
native validation would block the submit event before any script could read
the group. Validate in script and say which. Whichever control you touch last
clears the other.

An action bar may stick to the bottom of the viewport (`position: sticky;
bottom: 0`) so a long form never hides its own submit button. It follows the
same rule as the rest: a solid 2px top border and the page background, never
a shadow to float it above the content. Scope it to the form rather than the
page, so it scrolls away with the thing it acts on. di200-fieldnotes
(2026-09-11).

Gradients follow the same chrome/content line. A gradient that *encodes
data* is content, not decoration — wjeather's sky bands (2026-09-10), one
tint per forecast hour. Allowed. A gradient laid on for mood or depth is
still not.

More than allowed: wherever a gradient, or any other visual choice, can
convey data or meaning, that is the preferred design choice (2026-11-24).

Those bands started out blending into each other, softening by cloud cover.
The blur came out on 2026-09-11: a fading edge reads as softness rather than
as data, and an hour is a hard fact. Hard stops at every boundary — which is
the "rules, not chrome" instinct arriving in a data layer.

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

## States and errors: never by color alone

Contrast is one guideline of many. A state or status (error, warning,
success, selected, required) is always carried by a word or a shape as
well as a color (WCAG 1.4.1). Measured reason, in this kit: in dark mode
`--color-danger` (`red-3`) against `--color-accent` (`pink-3`) is 1.13:1,
and in light mode (`red-6` against `pink-5`) it's 1.64:1. For anyone who
doesn't see the hue, a pink link and a red error are the same mark.

**Status icons say what they mean.** An icon that carries the status
gets a text alternative naming it (`aria-label="Error"`, or `alt="Error"`
on an image), not its shape ("red circle"). When a visible word next to it
already says it ("Error: city is required"), the icon is decoration:
`aria-hidden="true"`, so it isn't read twice. Prefer the visible word.

**Form errors come in two layers.** On a failed submit:

1. **A summary at the top of the form.** A short heading ("Fix 3 things
   before sending"), then a list, each item a link to its field. Move
   focus to the summary (`tabindex="-1"`) so screen readers read it and
   keyboard users start there. Drawn the system way: a solid
   `--color-danger` border, `--color-danger-bg` ground, no radius, no
   shadow.
2. **A message under each field.** Icon plus a sentence that says how to
   fix it ("Enter a city"), tied to the input with `aria-describedby`,
   and the input marked `aria-invalid="true"`. The field's border gets
   thicker as well as turning red, so the change shows without hue.

Validate on submit or on leaving a field, never on every keystroke.
Messages clear as each field is fixed. Pattern from Anna E. Cook,
"Auditing design systems for accessibility" (Config 2021).

**Don't disable; explain.** Buttons stay live. Pressing submit early
shows the error summary saying what's missing, instead of a greyed button
that gives no reason. WCAG exempts disabled controls from contrast, and
that exemption is how faint, unexplained buttons get shipped. Where a
control truly can't act (a sold-out size), it keeps full contrast (label
4.5:1, edge 3:1), shows it with a dashed border, says why in text, and
uses `aria-disabled="true"` rather than `disabled`, so it stays
focusable and its reason can be read. Kristian, 2026-12-02.

## Auditing: one card per finding

When auditing a project or a component against WCAG, follow Cook's
three steps. Pick the scope (one component, a group, a theme, or the
whole site). Capture every place it exists (Figma, code, live page),
because they drift apart. Then cross-reference them into an inventory.
Each finding is logged the same way, so findings can be compared and
fixed in order:

- **Component**: what and where (`oblique` nav link).
- **Criterion**: WCAG number, name and level (1.4.11 Non-text Contrast, AA).
- **Measured**: the number, from `scripts/contrast.py` or a tool, quoted.
- **Impact**: who it stops and how badly (Blocking, Serious, Minor).
- **Fix**: the change, and which repo it belongs in.

Contrast is the easiest to measure and the least of it. Also walk the
rest of Cook's list: copy and readability, headings and page titles,
link purpose, hover and focus states, forms, layout and reflow, media
(captions, alt text), tab order and skip links, timing, and type.
Automated checkers catch some of it; keyboard and screen reader passes
catch the rest. Full list: the
[WCAG quick reference](https://www.w3.org/WAI/WCAG22/quickref/).

**First pass: `scripts/lint.py`.** It loads each page at phone width,
desktop width and in dark mode, and reports every finding as the rule,
the element, the measured value and the fix. It tests what a script can:
contrast of every text pair against what is actually painted under it,
`lang`, alt (including photos set as CSS backgrounds), skip link,
`aria-current`, focus rings, 44px nav targets on a phone, no radius or
gradient on chrome, no `disabled`, zoom not locked. Pages with a picked
set on `<html>` also get the candidate Rooms and Dates checks, as
warnings. Text on a photo comes back as EYE: a person looks. Run it,
then do the keyboard and screen reader passes; it doesn't replace them.
Validated 2026-12-08 on Kinderplatz: it found every failure from the hand
review (six section colors, 1.76 to 4.44:1; no `lang`; six photos with no
alt; no skip link; no `aria-current`; three phone numbers not `tel:`).

## Phone numbers: tap to call

A phone number written on a page is a `tel:` link, so a phone can dial it
with one tap. The visible text stays the way a person writes it; the
`href` is the full international number, digits only.

```html
<a href="tel:+16125551234">(612) 555-1234</a>
```

Found missing on Kinderplatz (three numbers, 2026-12-08). Decided
2026-12-08: it costs nothing and it's the shortest way to reach a person.
Check: `scripts/lint.py` fails any phone number in text that isn't inside a
`tel:` link (code samples excepted).

## Viewer settings: theirs to set, always honored

The style is the designer's call: colors, type, mood, and whether a page is
light or dark by default. A dark-by-design page is a legitimate choice. But
some settings a visitor makes are about being able to see, read or use the
page at all, and those win over the style, every time, in every project.
Decided 2026-11-09, while rebuilding toreallyappreciatedesignyou.

1. **Text size and zoom.** Every size is in rem and `kit.css` sets no root
   font-size (see "Typography: baseline grid"), so a larger browser text
   setting scales the whole system. Never `maximum-scale` or
   `user-scalable=no` in the viewport tag. Layouts reflow at 200% zoom
   without sideways scrolling.
2. **Reduced motion.** `prefers-reduced-motion: reduce` skips a flourish
   outright and slows an auto-advancing medium rather than removing it.
   Details in "Motion".
3. **Increased contrast.** `prefers-contrast: more` is asked for on purpose
   (macOS and iOS "Increase contrast", Windows contrast settings). `kit.css`
   answers it by making the muted and subtle text tiers the full text color.
   A project with softer tones of its own (captions at 70% ink, tinted
   wells, rules in a mid color) brings those to full ink too. A project
   that picks among color sets narrows the draw to sets that reach AAA.
4. **Forced colors.** Windows high-contrast themes replace every color
   with the visitor's own. Nothing survives that only as a color: the
   ending on toreallyappreciatedesignyou is pink *and* italic, a selected
   tab is inverted *and* bold, links are underlined. Borders and outlines
   carry structure, so they keep working (the browser recolors them).
   Shadows and background tints disappear, which is one more reason the kit
   builds structure from rules.
5. **Dark mode, one way.** `prefers-color-scheme: dark` is usually a
   deliberate choice (comfort, light sensitivity, or "Auto" switching at
   sunset), so never flash a bright page at it. `kit.css` flips its tokens.
   A page that changes its ground draws only from dark grounds, and "dark"
   is measured, not eyeballed: a mid-tone like `pink-5` carries light type
   but is not a dark ground. Light mode is the default most people never
   changed, so it isn't a request: a dark-by-design page stays dark for
   everyone. Respond to the setting changing while the page is open, too.

Contrast numbers are symmetric (`pink-2` on `cornflower-7` scores the same
as `cornflower-7` on `pink-2`), so any passing pair has a dark-mode twin
with its roles swapped. The eye isn't symmetric: light type on dark reads
heavier and can bloom, especially thin weights, so a dark twin may want a
slightly lighter weight or more letter-spacing. APCA, the proposed WCAG 3
method, scores the two directions differently for this reason.

Optional, not owed: following a light-mode setting on a dark-by-design
page, and a light/dark toggle (worth it on pages read at length; the recipe
is in "Dark mode").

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

## Images

**Winslow Homer recurs.** He appears in all three 2026 decks — *Mending the
Nets* (1882), *Art Students and Copyists in the Louvre Gallery* (1864),
*Blackboard* (1877), *The Veteran in a New Field* (1865). Working people,
plain light, no rhetoric. Worth checking him first when a brief involves labor,
attention, or instruction.

**Style**: Victorian etchings are a recurring source material — their
linework pairs naturally with the "dark brown line work on a warm ground"
color trope above, and they're public domain more often than not, which
also serves the sourcing preference below.

**Treatment**: bitmaps get tinted or color-overlaid into the page rather
than dropped in as an untouched rectangle — a.wjerk.shop uses
`mix-blend-mode: multiply` on every photo. Originally a file-size trick
(skip exporting separately tinted variants), it's kept because it also
visually unifies photos from different sources into one consistent page
instead of looking like stock art sitting on top of the design.

**Sourcing**: prefer free, public-domain, or Creative Commons / libre
imagery — flickr.com/commons, unsplash.com, and other sources TK. Also
check the relevant are.na channel(s) for already-collected material before
sourcing new images. *(Links pending — add here once supplied.)*

**Sizing**: `object-fit: contain` fills the box it is given and nothing
more. `max-width`/`max-height` let that box shrink to the image's natural
size, so a small image sits small in the middle of the frame. Pin the box —
`width: 100%; height: 100%` — and contain scales up into it.

Cap the upscale. Read each image's real pixel dimensions at build time and
cap around 2.5x; a 150px source blown up to fill a projector is mush. Set a
minimum source size and drop what falls under it.

**Type over images**: put it on an opaque block. Never straight on the
photo, never on a gradient scrim. You cannot know what is behind it — half
the chair-ness images are museum shots on white, where light type
disappears. An opaque block holds its ratio whatever the image does.

Anchor that block to a corner, a full edge, or dead center. A panel at an
arbitrary offset reads as a rendering tear rather than a layer.

**Weight, shown**: a site that states its page weight should also publish the
list behind it — every image file with its size, largest first, generated by
the build so it can't go stale (a.wjerk.shop `images.html`, 2026-10-07). Two
rules for that page. It is text only: links to the files, no `<img>`, and no
logo in the header, so the page that lists the images loads none of them.
And it flags files that ship but that no page uses, which is what makes it
a to-do list and not only a statement. Put a size label on a page itself
only where the visitor chooses to load something heavier; on every figure
it is noise.

**Favicons: one mark per surface, a letter in the family's frame.** A site's
tab icon is the project's own drawn mark, not a default or an emoji. When a
site has more than one surface (a reading side and a working side), give
each its own letter in the same frame, so the tab says which one you are on
and the two still read as one project (library, 2026-12-17: an "L" for the
public shelf, an "A+" for the add-a-book page, same stacked-pages frame, same
purple ground, ink #191513 on #A38DA1 at 5.94:1). Ship an SVG, a 32px PNG,
and a 180px PNG for iOS's home screen (which ignores SVG). Set a light
ground (brown-0, #FBF5F2) *inside* the icon and not a transparent one,
because the ink outlines vanish on a dark tab and iOS fills transparency
with black. Pick the icon in one place (the layout, by route) so a page never
carries two `rel="icon"` links. Draw it for 16 to 32px: the letter and the
frame survive, fine detail (the text lines) turns to a smudge, and that's
fine.

## Motion

Not part of the base kit — `kit.css` ships no animation utilities.
Animation is a per-project, special-idea flourish, not a system default.
a.wjerk.shop's homepage logo (grayscale→color, red→green over 30s) is that
kind of one-off, not a pattern to reuse elsewhere. This may change as more
projects need it, but the starting rule is: ignore motion unless a
specific idea calls for it.

Auto-advancing media is the exception — a slideshow left running is motion
as the medium, not as a flourish. It carries two obligations. Honor
`prefers-reduced-motion: reduce`, slowing the thing down rather than
stripping it out. And scale dwell time to content length: a 30-character
line and a 270-character passage do not need the same time on screen.

wjeather's wind drift (2026-09-11) is the one-idea flourish in practice:
when the app opens or refreshes, each hour's wind lines (long dashes, so
movement along them shows) drift the way that hour's wind blows for ~4 s,
then settle still. The motion carries meaning — it tells a north wind from a
south one — and it's brief on purpose: under WCAG 2.2.2's 5-second threshold,
so no pause control is needed, and near-zero battery cost. Unlike an
auto-advancing slideshow, it's a flourish rather than the medium, so under
`prefers-reduced-motion` it's skipped outright; the still lines keep their
angle and spacing.

onething's stamp (2026-10-07) is the second: the card just acted on stays on
top for about a second — a pink "✓ Done" sticker slams onto its right
corner, or a dark "Skipped" tab pops up on its left — then leaves toward the
side of the button that was pressed. The motion says which thing happened and
where the card went (gone, or to the back of the pile). The state has already
changed underneath, so nothing waits on the animation. Under
`prefers-reduced-motion` the stamp or tab still appears and the card is then
simply gone.

## Presentations: the slide is not the script

Written from a measurement pass on `~/Code/lectureScripts/
lecture-design-thinking/di200-wk1-deck.html` (67 slides) — every number
below comes from that deck. Expect this section to get revised against a
wider sample; see NOTES.md.

A lecture is two documents. The script carries the argument; the deck does
not. That lecture's script already exists as
`di200-wk1-reading-script.md` (45KB), which means every explanatory
paragraph on a slide is duplicated prose — the deck holding the speaker's
job and competing with the speaker to do it.

**A slide holds what speech cannot.** Four things read better in the eye
than in the ear, and a slide gets one of them:

- a name — `Emic` / `Etic`, `Research`, `Extraction`
- a list, parallel and scannable, no item longer than a line
- a comparison, because contrast is spatial and speech is linear
- a line worth quoting, sized to be read from the back of the room

**A slide never explains itself.** If a line only makes sense with the
sentence beneath it, that is a paragraph with a headline. Cut to the line
that stands alone, or drop it and say it out loud instead.

## Presentations: plain, aphoristic, unexplaining

The register is the same instinct as the `bjorn-voice` skill, one notch
harsher — the medium removes the need to argue at all. Name things, list
them, set them against each other. Nothing superfluous, no explanation,
no qualification.

This is a rule about protecting something already present, not installing
something new. Across that deck's 29 `.lead` lines and 31 headings, 72%
already run 13 words or under, and those are uniformly the strong ones:
"Consent is not transitive." "You cannot code a vibe." "Photograph both.
The photographs are identical." The break in the data is clean — under
~13 words the lines land, over it they turn into argument. The five
weakest leads are all 23–27 words.

So the failure mode is dilution, not absence. **The aphorism should be
the whole slide, not the headline on top of a paragraph.** The worst
slide in that deck (111 words, two `.rows` entries on Leonardo and the
Bauhaus) contains the line that should have been the entire slide —
"That is prototyping as a curriculum" — demoted to an inline `.accent`
span inside the explanation.

## Presentations: density, and the shrink tell

Big type, little on it. Keywords, aphorisms, comparisons; bulleted lists are
good. Not tons of explanatory text.

**Short remarks: under ten words a slide.** Measured across three decks he
built and stands behind — "On Mending," "On Making Stuff," and "Loose Threads,"
all 2026 — the content slides run **two to eight words**, median about five.
"A person can mend alone …" "Twenty questions." "Everything is material."
"You need practice." Nothing in these decks argues; every slide names.

These are **five-to-ten-minute ceremonial talks**: convocation, a faculty
assembly opening. Five to seven slides, one aphorism each, one image each.
That is a form, and its density rule is not transferable by itself.

**A long lecture is a different form and its number is not yet known.**
`di200-wk1-deck.html` is 67 slides for a full class session, at a median of ~58
words with 13 slides over 75. It is too dense — the 10 inline font-size
overrides prove that independently, and the explanatory prose is duplicated in
its own script file — but "too dense" is not the same as "should be five
words." A lecture has to carry definitions, comparisons, citations, and a
timeline, and it earns more per slide than a seven-slide address does. The
right ceiling for it will come from lecture decks he stands behind, which do
not exist in this sample yet. See NOTES.md.

The count is a symptom rather than the rule. Past roughly that length what is
on screen is *structurally* the wrong thing — explanation, which belongs to the
mouth.

**Never shrink type to fit.** `di200-wk1` carries 10 inline
`style="font-size:1.9cqw"` / `2.1cqw` overrides, each one a slide whose text
did not fit at the sheet's own scale. Every one marks a slide that should have
been split. The type scale is the instrument that tells you a slide is
over-full — spending it to hide the overflow destroys the only warning the
system gives.

## Presentations: the deck is the essay's pull-quotes

Both 2026 decks have the same architecture, and it is the practical form of
"the slide is not the script."

Write the prose first. Then pull its aphorisms — the lines that already stand
alone — and give each one a slide and an image. "On Mending" is six fragments
lifted almost verbatim from the FEC remarks: *Making gets excitement;
Maintenance gets nothing … · A person can mend alone … · Returning to the same
knots … · Where to help with the mending … · A big net takes many hands …*

Two consequences worth stating. The deck cannot hold explanation because the
explanation is still in the essay, where it belongs. And the aphorisms get
written under prose conditions — with an argument around them to earn them —
rather than being invented to fill a slide.

One dense slide per deck is fine when it is genuinely informational (the
Faculty Assembly dates), and it should look like the exception it is.

**The title is a formula.** A short abstract noun phrase, then a parenthetical
gloss in plain speech, usually opening "or,". All three 2026 decks:

- **On Mending** *(What's left to fix so we get back to what matters)*
- **On Making Stuff** *(or, why nobody will just tell you if something's good)*
- **Loose Threads** *(or, Make Hay While Society Crumbles Around Us)*

The noun phrase carries the metaphor; the parenthetical says the thing
straight, and is where the humour goes. Neither half works alone — the abstract
title without the gloss is a mood, the gloss without the title is a memo.

Punctuation carries register. "On Mending" trails five of six fragments on an
ellipsis — the work is ongoing, nothing is closed. "On Making Stuff" ends every
line on a full stop — these are claims made to new students. Same author, same
year, opposite mark, deliberate.

## Presentations: one axis of visual coherence, not two

**Start by looking for a metaphor that can carry the whole arc.** That is the
preferred shape, not one option among several: a single figure, declared up
front, running from the title through every slide to the landing. "On Mending"
and "Loose Threads" both work this way and both are stronger for it. Reach for
the per-slide mode below only when no such figure presents itself — it is the
fallback, not the alternative.

A deck needs its images to read as a family. There are three ways to get one,
and you pick **one**:

- **Subject.** "On Mending" is seven paintings of people mending nets, spanning
  Avercamp (1634), Homer (1882), Mønsted (1891), Sorolla (1902), Myrer (1954)
  and Collins. Wildly different centuries, palettes and styles; one object.
  `chair-ness` is the same move at archive scale — all chairs, any era, any
  photographic style.
  "Loose Threads" is the same move on a different object: five paintings of
  harvest and haymaking — Stubbs (1785), Homer (1865), Ancher (1905), Hodler
  (1910), Munch (1917) — and the slide text takes its vocabulary straight from
  them: *soil, field, tending, cultivating*. As in "Mending," the pictures
  supply the words.
- **Period.** Everything inside one era. Note that this axis has not actually
  been used deliberately yet — see the "or don't declare one" note below.
- **Kind.** All paintings, all prints, all etchings. Coarser, and it does
  double duty: it is also a noise filter, because keyword searches otherwise
  return vessels, daggers and reliquaries whose catalog text merely mentions
  the word.

**The fallback: declare no axis at all.** "On Making Stuff" was built with one
rule —
everything public domain — and then image chosen per slide for what looked
right against that slide's aphorism. Its images do land inside a roughly
1864–1915 band (the Louvre copyists, a raft, a tiger engraving, a blackboard, a
Munch), but that band was **emergent, not chosen**: the product of taste
converging, not a constraint applied. Worth knowing so the coherence is not
mistaken for a rule that was followed.

This is a legitimate mode when no arc-spanning metaphor is available. Declaring
an axis buys guaranteed coherence and costs you the best per-slide match;
choosing per slide buys the match and leaves coherence to your eye. Prefer the
declared axis. What is *not* available either way is declaring two axes — that
returns nothing (below).

**When the prose braids two metaphors, the deck commits the images to one.**
The Spring 2026 remarks run threads and agriculture together — threads staged
as a failure in the opening, agriculture saturating everything after. The deck
keeps both in its title (*Loose Threads (or, Make Hay While Society Crumbles
Around Us)*) and gives every one of its five images to harvest alone. The title
can hold the ambiguity; the pictures cannot, because a set of images is read
all at once and two figures in it reads as indecision.

**Combining axes over-constrains to nothing.** Measured: "chair" filtered to
Victorian etchings returns zero usable results, where either constraint alone
returns plenty. Pick the axis, then let everything else vary.

## Presentations: a closed set of layouts

One deck should not read as five decks interleaved. That deck runs five
unrelated layout modes with no stated rule for which a given slide takes:
`.rows` (year/description table, 11 uses), `.cols`/`.col.ruled` (6),
`ul`/`ul.tight` (16), `.lead` statement slides (16), and
`blockquote.big`.

The rule is a small closed set of named archetypes, each with a stated
trigger — this kind of content takes this layout. **Which archetypes
belong in the set is not decided yet**; it needs a wider sample than one
deck. See NOTES.md.

## Presentations: imagery

Public-domain painting and artwork as full-bleed slide backgrounds,
chosen for a metaphorical relationship to the content, is a deliberate
personal move — treat it as the default ambition for opener/beat slides,
not a decoration to add if there is time. Extends the Images section
above; the sourcing, treatment, and sizing rules there all apply.

**Find the imagery while drafting, not after.** The metaphor runs both ways —
a found image feeds the writing as often as the writing selects the image. The
2026 FEC fall kickoff remarks ("Mending") were illustrated with paintings of
fishermen and women mending nets, and the nets then supplied the prose its
vocabulary: repair, collective, patient, something torn that people take back
out tomorrow. Treated as a final illustration pass, that exchange cannot
happen.

The exchange is not one-directional, and not one-pass. In that piece the
figure is *named* ten paragraphs in but *seeded* six paragraphs before that
("An empty room mends nothing") — a phrase planted on a later revision, working
backwards, so the image would read as recognition rather than introduction.
Choosing artwork early is what makes that third pass possible. The prose-side
rules for carrying a metaphor live in the `bjorn-voice` skill, "Sustaining a
metaphor across a whole piece."

**The brief is yours; the search terms are not.** A slot carries the metaphor
in the writer's own words. Translating it into the concrete nouns a keyword
API can match is the machine's job — a metaphorical brief searched verbatim
returns nothing useful ("ordinary labor in a working interior" returns *The
Death of Socrates*). Keep the two in separate fields so the original is never
flattened into keywords.

**Slots carry intent, not filenames.** A hardcoded
`style="--img:url('images/beat-history.jpg')"` cannot say what the image
is *for*, so it can neither be searched against nor prompt you. Slides
declare a slot and a brief instead:

```html
data-img="beat-history"
data-img-brief="an older lineage — surveying, notebooks, workshop labor"
```

**The working build is loud; the presentation build is silent.** An
unfilled slot must be conspicuous on the desk — slot name and brief,
rendered in accent — and must fall back silently to the flat ground when
projected. Never show a TODO to a room. That deck's `images/README.md`
gets the second half right and the first half backwards: missing files
fall back quietly and the credit line sits commented out, so the system
is silent about its own gaps. All five of its beat images are still
missing, which is what that silence buys.

**Every background image carries a credit line** — source, collection,
year, license — written at pick time, not deferred.

**Scrim and verify against the worst case.** Contrast over an image
cannot be eyeballed, because the image is not knowable in advance.
`di200-wk1`'s beat slides are the model: a `brown-8` scrim at
`--scrim: 0.80`, computed against a hypothetical pure-white photograph —
`gray-0` text at 9.03:1, `gray-1` at 7.98:1, `pink-2` at 5.20:1. Real
photographs run darker, so actual contrast only improves. Dial the scrim
per-slide for an already-dark image, and recompute: 0.70 drops to
6.29/3.62, AA but not AAA.

## Presentations: featuring images in HTML decks

Worked out on `~/Code/lectureScripts/lecture-chair-ness/chairness-deck.html`
(2026-11-17), the first HTML talk deck built around pictures instead of text.
The di200 decks put every image under a 0.80 brown scrim. That keeps the type
legible, but the photo is mostly gone, so the image is decoration, not content.
When the pictures are the argument (a talk about chairs is pictures of chairs),
use these instead:

- **Never dim the image.** Text does not sit on a photo. It sits on an opaque
  paper card with an ink border (tilted a couple of degrees for a beat slide), or
  beside the photo in a split. Contrast is then just ink on paper, 13.73:1, and
  no worst-case scrim math is needed.
- **The exception: a painting as a section's ground.** When the picture is
  the mood of a section rather than its evidence, it can hold the whole
  slide, under a veil of the slide's own ground color, with type set
  straight on top. This is the move the Figma lecture decks make most
  (AY26–AY27): one public-domain painting per section, changing when the
  section does, and the credit always top right. Do the worst-case math
  instead of eyeballing the veil. Pick the lowest opacity at which the
  ground's ink still clears 4.5:1 over a pure-black pixel (dark ink) or a
  pure-white one (light ink), then add a couple of points. In
  `talk-deck/` that is `--veil` on each ground: paper 52%, mint 58%, sage
  65%, mauve 66%, clay and ink 68%, olive and wine 80%, plum 84%, slate and
  forest 90%. Light grounds let the painting show at about half strength;
  dark ones bury it, so a painted section takes a light ground.
  `.painted` reads `--img`, the slot `tools/commons` writes, so the credit
  comes from the source.
- **Multiply object photos into the ground.** A museum or product shot on white
  gets `mix-blend-mode: multiply` on the paper ground. The studio white turns
  into paper and the object stands on the page, not in a white box. Level the
  photo first so its background is true white (`magick in.jpg -level 0,90%`). A
  light-gray background leaves a visible box. A **white object** on white
  disappears entirely, so use a darker finish of the same object.
- **Objects share a floor.** Chairs (or any standing object) in a row sit on one
  ink rule, aligned bottom (`object-position: bottom`). Repetition gets one floor
  per row. The rule is the brown line work doing structural work.
- **Every image gets a museum label, in one format.** Three lines: the object's
  name in bold; maker, year; then the photo credit in gray-6 ("Photo:
  Daderot, CC0"). No description or argument in the label; that is spoken.
  Leave a credit line out rather than guess it, and list the unknowns.
  When every image on a slide shares one source, credit it once for the
  slide ("Photos: Vitra Design Museum") instead of under each object. On a full-bleed photo it sits in an opaque paper box in the bottom-left
  corner. In a lineup it sits under the floor.
- **Repetition is a layout.** The same image tiled (12 identical Chaise A chairs
  under a search box reading "restaurant chair") says "everywhere, the same"
  faster than a sentence can.
- **Page screenshots are not images.** are.na Link-block previews are often a
  screenshot of the page or a bot check. Crop the object out or skip it. Look at
  a contact sheet before any image reaches a slide.
- **Your own screenshots aren't either.** A slide showing Acrobat or Chrome
  with the menu bar, toolbar and window frame still on is laziness, not
  documentation. The 2021 sustainable graphic design deck has about 15 of
  them, and they're its weakest slides. Show the thing itself. For a book,
  export the spread from the PDF or photograph the printed copy. For a
  website, capture the viewport only, with no browser frame, or show a
  detail. If the slide's point is the URL, set the URL as type.

- **The slide fills the window. No letterboxing.** A fixed 16:9 stage leaves
  bars on any other screen shape. The stage is `100vw × 100vh`, and type is
  sized in `--u: min(1cqw, 1.7778cqh)`, so on a wide or tall window it scales
  to whichever side runs out first. Photos keep `object-fit: cover`, so they
  bleed to the window edge on any screen.

- **Hang the opening quotation mark.** `hanging-punctuation` only works in
  Safari, so wrap the opening “ in a span with `margin-left: -0.42em` (Work
  Sans; measure again for another face). The first letter lines up with the
  lines and the citation below it.

- **Knockout type is allowed when the photo has room for it, and you measure.**
  Big, bold, paper-colored type set straight on the photo, with no card and no
  scrim, works when the text can sit on a dark, even part of the picture. On
  the Chair-ness Ono slide the quote splits into two columns either side of
  the fire. The test is the brightest 2% of pixels under the text, not the
  average: there it was 3.16:1, which passes AA for large bold text (3:1).
  Bright areas (the flames) fail. When the type has to cross them, give it an
  ink outline (`-webkit-text-stroke: 0.14em` with `paint-order: stroke fill`,
  so the outline sits under the letters). Paper on ink is 13.73:1 whatever
  the photo does, and an offset outline comes before a shadow in the kit.

- **One giant word breaks the canvas edges.** A single word set bigger than
  the slide, so its letters run off the edges, reads as a full stop in the
  talk. From the systems-thinking deck: BREAK and LUNCH (slides 49 and 71) in
  Syne 800 at `font-size: 20cqw`, centered on brown-8. Size it in `cqw` so the
  crop is the same on any screen, and check that the word still reads with
  its first and last letters cut. Use it for one word that marks a change of
  pace (a break, a section, a turn in the argument), not for a sentence.
  Kristian picked these two slides out (2026-12-01) as the systems deck at
  its best.
- **A word cloud rotates faces, not colors.** On the Chair-ness deck, twelve
  words set in one face read as a sentence, and alternating bold or pink
  wasn't enough. Four libre faces in rotation (Basteleur Moonlight, Work Sans
  800, Le Murmure, Sligoil Micro Bold) make it read as a cloud. Size each face
  to a similar visual weight (Le Murmure about 1.15em, Sligoil about 0.8em),
  keep everything in ink, and self-host the fonts beside the deck.

Layout set for an image-led deck: `.title`, `.bleed`, `.split`, `.lineup`,
`.repeat`, `.say`, `.list`, `.numbers`. The deck also keeps the di200 slot
convention (missing images silent, D shows the slot and its brief) and adds A
for a 25-second auto-advance with a pink progress bar.

## Presentations: reuse before making

Reduce, reuse, recycle, applied to the deck itself. Before making a slide
or fetching an image, check what already exists: the slide library (the
HELLO opener with its live CO₂ reading, the "Who are you & why are you
here?" collage, People Processing Plastic, BauErden, the contact card,
"The End!?"), the bitmap engravings already turned into masks
(`scripts/bitmap.sh`), the Dropbox `visual-library`, the deck's are.na
channel. A slide that has worked in one talk is a module for the next,
and the personal talks are mostly built from them. New work goes into
what's missing. For HTML decks this means shared slides and shared image
caches, not copies (see NOTES.md, "slide sharing between decks").

## Presentations: sourcing, in this order

Machine narrows, you choose, machine writes the credit line. The metaphorical
judgement is the part that does not automate; reducing four million
public-domain objects to forty worth flipping through is the part that does.

**One are.na channel per deck.** The established practice, and it is the image
family made concrete: `are.na/kristian-bjornard/lecture-mending-nets` holds the
21 blocks behind "On Mending" — four Homers, Sorolla, Israëls, Avercamp,
Mønsted, Kuniyoshi, Utamaro, Myrer, Collins. Collect into the channel while
drafting; the deck names it and everything in it is a candidate. The cascade
below only tops that up.

1. **The deck's own channel**, if it has one. Everything in it, no filtering —
   channel membership *is* the curation.
2. **The rest of your are.na** — `GET /v3/search` with `user_id` searches
   everything you have ever saved in one request.
3. **Wikimedia Commons** — for a named artist or artwork, this is the one that
   works. See the routing rule below.
4. **Museum open-access APIs** — the Met (`collectionapi.metmuseum.org`), the
   Art Institute of Chicago (`api.artic.edu`), Cleveland
   (`openaccess-api.clevelandart.org`). No key needed. Best metadata, reliable
   high resolution, real subject indexing.

**Route by what you are searching for, not by source quality.** This is the
correction that matters, and it was measured:

- **A concept** ("ordinary labor in a working interior") goes to the museum
  APIs. They have curated subject metadata. Commons matches raw catalog
  keywords and returns a recording studio for *Aeron*.
- **A named artist or artwork** ("Sorolla mending nets") goes to Commons. The
  museum APIs can only return what they own, which is a severe bias:
  searching AIC for Sorolla, Mønsted, Israëls, Avercamp or Kuniyoshi returns
  its own Winslow Homers every single time. Commons aggregates across
  collections and holds all of them.

The practical consequence is that the American museum APIs are close to
useless for the European and Japanese painting this work actually reaches for.
They are a depth source, not a breadth source.

**An are.na hit that is too small to project is still the best row on the
sheet.** are.na saves whatever the source page served, so a 150px Flickr
thumbnail is common — searching "mending" returns Sorolla's *Mending the Nets*
at 150×150. Do not discard it. It names an artwork already chosen; the other
sources then find a printable copy. Keep it visible and mark it as a lead.

Filter candidates to public domain and ≥2000px before they reach your eye:
RULES.md caps upscale at 2.5x, and a projector eats resolution.

## Presentations: local files, never hotlinks

A projected deck references local image files. Network is not a runtime
dependency in a room you do not control. `chair-ness` already models the
split — one manifest, two builds: `slideshow.html` resolves 247 local
`images/` paths, `slideshow-web.html` hotlinks are.na's CDN and ships no
local files.

Image caches stay out of git. `chair-ness` gitignores `images/`,
`links/`, and `vitra/`, holding 423 images and 348MB on disk against a
5.5MB `.git`. The canonical record is the are.na channel plus a
`manifest.csv` — id, title, source URL, license, `image_url_large`,
`local_path`.

The cache is shared across projects and lives in Dropbox, so it syncs to
both computers and stays out of every repo:

- **One deck's images**: `~/Library/CloudStorage/Dropbox/2 Teaching/
  lectureScripts-files/<lecture-folder>/`. The folder name matches the deck's
  folder in `~/Code/lectureScripts` (`lecture-systems-thinking/images/` and so
  on).
- **What gets reused across decks**: `~/Library/CloudStorage/Dropbox/
  visual-library/`. Most of all `etc.usf.edu/` (about 420 engravings from
  ClipArt ETC, as TIFFs): line-art books, plants, tools and figures, the
  white-ground spot illustrations in the 2021 sustainable graphic design deck.
  Most are 1-bit bitmaps (342 of them; 39 are 8-bit grayscale). In InDesign a
  bitmap's white drops out and its black takes any swatch, so one engraving
  serves any ground. The web equivalent is a **mask, not an image**:
  `scripts/bitmap.sh` writes a 2000px-tall PNG with the engraving in the
  alpha channel, and CSS supplies the ink:
  `background-color: var(--yellow-3); mask: var(--mask-oak) center /
  contain no-repeat`. Never a JPG (the white would come along), never the
  TIFF. **Never `mask: url(oak.png)` either.** Browsers fetch mask images
  under CORS, so a deck opened from disk shows nothing where the engraving
  should be. That's how a projected deck gets opened, so it fails in the
  room. `bitmap.sh` also writes `masks.css` with each PNG inlined as a data
  URL in a `--mask-<name>` property. Link that file and it works
  double-clicked. Found 2026-12-01: the prototype only rendered in a test
  browser with file access turned on.
  Grayscale sources mask the same way, with their mid-tones as partial
  transparency. Tested 2026-12-01 in brown-9 on white-1, yellow-3 on
  green-6, pink-3 on brown-9, and white-1 on gray-6.
  **`visual-library/BM patterns/`** holds the 1-bit grounds that get reused:
  `everything-is-connected.tif` (the warped triangle mesh behind the 2021
  deck's section breaks, 25000 × 37167; crop the full width from the top to
  16:9). The mesh is Kristian's own ink drawing, made for "Everything Is
  Connected" in his 2009 MFA thesis. The master files are in `Dropbox/2
  Teaching/z Misc/5 Spring 2009/1 GDMFA/1 Thesis Melange/10 Everything is
  connected/Triangles/`: the scan (`triangles_big_orig.tif`), the 1-bit
  crop (`triangles_big_crop_BM.tif`, 16063 × 23875) and the InDesign file.
  It's his, so no license limits and no credit line. Also in the folder: `woodgrain-drawn.tif`, `VoronoiGrid.tif` (too detailed at full
  size; a center crop at 50% reads), chickenwire, stripes and halftone
  vignettes. Same treatment as the engravings, with `mask-size: cover` so a
  pattern fills its frame instead of fitting inside it.
  **`visual-library/PPSigns-and-Symbols/`** holds 962 1-bit TIFFs, named by
  book page and quadrant (`SS014TL` = page 14, top left), almost certainly
  from The Pepin Press *Signs & Symbols* CD. It covers alchemical and
  planetary glyphs, runes, crosses, stars, arrows, technical symbols, Japanese
  *mon*, tomoe, zodiac engravings, month banners, trade emblems, heraldry,
  sports pictograms, road and hazard signs, and pointing hands. Masks like
  the rest. Confirm Pepin's terms before any commercial use. The frets and
  crests include hooked-cross forms, and the heraldry includes imperial
  eagles: choose those deliberately.
  ClipArt ETC's terms are not public domain: free for non-commercial
  educational use, up to 50 items per project, with credit. Teaching decks
  qualify. Anything sold or published commercially needs a different source.

## PDF generation: Markdown → pandoc → WeasyPrint

Print output (syllabi first, in `~/Code/syllabiBuilder`) is built from
Markdown, not authored in a page-layout tool or exported from a live web
page. Source: `.md` → `pandoc` (to styled HTML5) → `weasyprint` (to PDF).
Reach for this pipeline before a puppeteer/wkhtmltopdf-style browser-print
or a GUI layout tool — it's plain text in git, diffable, and rebuilds
without a browser.

`print/` in this repo is the generalized, drop-in version of that
toolchain — `print/md2pdf.sh`, `print/pandoc-template.html`,
`print/print.css` — start a new print job by copying that folder rather
than starting from `syllabiBuilder`'s syllabus-specific one.

The print stylesheet is not `kit.css` linked as-is — print has its own
`@page` rules (margins, running headers/footers, page-break control) that
don't belong in a screen stylesheet, so `print/print.css` is a **separate
file that restates the subset of kit tokens it needs** (`--color-text`,
`--color-accent`, `--color-border`, the baseline-grid `--text-*`/
`--leading-*` rungs) rather than importing the whole kit. Same warm-
ground/brown-line-work/pink-accent/OFL-fonts-only rules apply.

Fonts default to `--font-sans`/kit.css's own system-stack fallback, so
`print/print.css` works with zero setup. A project earns its own display
font the same way the kit does — self-host an OFL `@font-face` (a local
file path or a sibling repo's `fonts/`) and override the variable; see the
commented-out example at the top of `print/print.css`. WeasyPrint has no
access to a browser's installed-font fallback or a CDN at build time, so
the font has to be a real file on disk either way.

Two structural conventions worth keeping on the next print job, both
already wired into `print/md2pdf.sh`:

- **Shared boilerplate via include directives** (`<!-- include:
  path/to/file.md -->`, resolved relative to the including file, nesting
  allowed, a missing include aborts the build) — keeps repeated legal/
  policy text in one place instead of pasted into every document.
- **Drop a section by heading** (`-x "Section Heading"` removes an `##`
  section and everything under it before rendering) — lets one source
  document produce both an internal draft and a clean external copy,
  rather than maintaining two files.

On macOS, WeasyPrint's pango dependency needs
`DYLD_FALLBACK_LIBRARY_PATH` pointed at the Homebrew lib dir — `print/
md2pdf.sh` sets this itself rather than assuming it's already in the
shell environment.

## Bjook: books → HTML → WeasyPrint

Books are built by Bjook, which is meant to grow to make any kind of book or
publication: look there first, and add a kind rather than writing a one-off
script (2026-12-10). It lives in its own repo, `~/Code/bjook`
(moved out of `tools/bjook/` here on 2026-11-17, with its history). It is a
sibling of the `print/` pipeline with the same engine (WeasyPrint) and the
same reasons: plain text in git, a design that is a CSS file, a rebuild in
seconds. `kind` in `book.toml` picks the kind of book: `poems` (the
default), `paper`, a newspaper, `shelf`, a catalog drawn as spines, and
`essays`, chapters whose typesetting is computed from their own prose
(all three below), `photos`, a photo book with bleed, and `variable`, text
pages in a variable font (below). Like every other project it
copies `kit.css` rather than linking here. The rules for books stay in this
file.

Poems skip pandoc. A poem is lines and stanzas, and Markdown's paragraph
model fights that, so the tool writes one `<div class="line">` per line
itself.

A book is a folder outside this repo (this repo is public; a manuscript
isn't the kit's to publish): `book.toml` for the page and type, `poems/`
with one file per poem, `order.txt` for the sequence, `style.css` for that
book's overrides. The tool holds everything shared.

Conventions, borrowed from Crown and OSP's html2print and kept on the next
book:

- **The page count is a multiple of four.** A folded sheet is four pages.
  The build pads with blanks before the colophon and says how many, so the
  colophon lands on the back and the padding is a visible decision.
- **Snapshot a proof worth keeping** (`build --snap "note"`): a timestamped
  copy of the PDF and the booklet in `snapshots/`. `build/` is disposable
  and gitignored.
- **Judge it as spreads.** `bjook watch` serves a preview of the built
  PDF as facing pages and reloads on save. It shows WeasyPrint's actual
  pages, not a browser's guess at them. Its Guides button draws the text
  block and baselines.
- **Start from the template** (`bjook new`), not from the last book.
- **Sequence in `order.txt`.** Reordering is moving a line; cutting a poem
  is commenting it out. The poem file is never deleted to drop it.

Typesetting defaults, each one a line in `book.toml` or `book.css`:

- **A gesture can cross the fold; reading text can't.** Something there as
  a gesture (a shelf of spines, a line of display type, an image) can run
  through the gutter and lose a little to the binding. Small text meant to
  be read, a paragraph, stays out of it. (*A Library*, 2026-11-26.)

- **Everything vertical is a multiple of the leading**, the print form of
  the baseline grid above. Lines on facing pages, and on the two sides of a
  leaf, share baselines, which matters on thin paper where the back shows
  through. Keep the text block (page height minus top and bottom margins) a
  whole number of lines: half letter at 15pt leading is 33 lines.
- **Poems are flush left, never centered**, one to a page, each starting at
  the same height. An untitled poem keeps the title's lines empty.
- **A poem breaks between stanzas**, not inside one, when it runs over. The
  build lists every poem that runs past a page; that list is the first thing
  to read after changing a margin or a size.
- **A poem that runs on says so.** `[continues]` prints a small mark at the
  foot of the page it leaves unfinished, at the inside corner, toward the
  page it continues on. Without it the foot of a page can't tell the reader
  whether the poem ended. Because the break always falls between stanzas, the
  mark never has to say whether the gap is a stanza break.
- **A poem can end with a sign** (`[book] end_mark`, e.g. ‡): one empty
  line, then the mark, flush left. With the continues mark it makes the foot
  of every page unambiguous. It takes two lines, so check the build's list of
  poems that run over after turning it on.
- **A long line turns over with a hanging indent** (2em), so a turnover
  can't be mistaken for a new line.
- **No hyphenation, no justification.** The poet broke the lines.
- **Text prints solid black**, not `--wjerk-black`. A brown mix on an office
  laser is a halftone, and 10pt serifs go soft. The warm ground is the paper
  stock's job in print.
- **Typographer's marks are set at build**; the poem files stay as typed.
  Straight quotes become curly, `'` becomes a real apostrophe (including the
  leading ones: ’90s, ’em), and three dots become one ellipsis. This covers
  the title, contents, running heads and colophon too.
  It covers data too: catalog titles and names arrive with straight marks
  and get the same treatment, on the page and on the site (*A Library*,
  2026-11-27). Search folds the marks back, so a typed `'` still finds `’`.
- **Vertical type on screen: `text-orientation: sideways`.** With
  `writing-mode: vertical-rl` the default (`mixed`) stands curly quotes and
  apostrophes upright, full width, in a fallback face ("The ABC ’ s"), in
  every face on the roster. `sideways` turns each character with the line,
  like type set on its side. (The library's spines, 2026-11-27. Bjook's
  printed spines rotate the label instead, so they never had it.)
- **Em dashes are spaced.** A dash stands clear of its neighbors: `word —
  word`, never `word—word`. At build, `--`, a spaced hyphen and a spaced en
  dash all become a spaced em dash, and an unspaced one gets its spaces. The
  space before is a no-break one, so a turned-over line never starts with the
  dash; a dash that ends a line keeps the space before it. An unspaced en
  dash in a range (1990–1995) and a hyphen inside a word are left alone.
- **A book is also a website** (`bjook site`). Same text, same typefaces,
  same typographer's marks; only the stylesheet changes. One poem to a page
  as in print, with the running head as the link back up and the poem's
  number, set like the folio, between previous and next. Colors, dark mode
  and the focus ring come from `kit.css` unchanged, so the ink on screen is
  the kit's brown, not print's solid black. Sizes are rem on the kit's 6px
  rhythm (poems 18/30). The print-only signs stay in print: no continues
  mark, since a web page doesn't run out. Fonts ship as `.woff2` cut down to
  the characters the book uses. A book's print overrides live in its
  `style.css`, its web overrides in `site.css`.
- **The site's front page is a bookshelf**, after the Sustainabilitist
  library, in the Wjerk palette. Each book is a cover standing on a shelf
  board: the cover is the book's own page drawn to scale (a 4.25in book is
  smaller than an 8.5in one), in dark brown line work on a pale kit tint
  (steps 0–2, the icon family's rule), with the title and author in the
  book's own typefaces. The boards are dark brown planks (`--wjerk-brown`), thick, with a
  thin lighter strip on top (`brown-5`) as the surface the books stand on;
  pink was tried first and read as a rule, not a shelf. In dark mode the
  plank is `brown-5` under `brown-3`, since no dark brown shows on
  `brown-9` (`wjerk-brown` is 1.71:1 there, `brown-5` 4.36:1). The page
  spends no pink outside the focus ring and link hover. A cover keeps its paper and ink in dark mode, as an object
  would, and inverts on hover and press. `[site] cover` names the tint.
- **The site has no breakpoints.** The shelf is one wrapping flex row: each
  book carries its piece of board as a bottom border and the pieces join, so
  a shelf forms under every row at any width. The contents list is CSS
  columns, and display type and spacing are `clamp()` (rem at both ends).
  The reading sizes stay fixed on the grid.
- **Fonts come from `~/Code/libreFontLibrary/Families` by family name**, read
  from the font's own name table, embedded from the file. `bjook specimen`
  sets one poem in several faces at the book's size before choosing.
- **The page number is placed from the paper's edge** (`[folio] from_edge`),
  at the outside corner. Measuring from the trim is how a folio gets
  specified and checked with a ruler; it also stays put when the bottom
  margin changes.
- **A running head is off by default.** With one poem to a page, each page
  already opens with its own title, and a head above it is a second title.
  It earns its place in a prose book, where pages have no other label.
  `[head]` turns it on: author on the left page, title on the right.

### Photo books (`kind = "photos"`)

- **The book is one list.** `order.txt` holds photos, text and made pages in
  reading order, so moving a line moves a page, as with poems.
- **One line, one page.** Page numbers are known before layout, so a contents
  or a map can carry them.
- **Photos have no border**, and hang from one top margin with the caption as
  wide as the photo.
- **The cover is its own file**, since printers take it apart from the inside.
- **Plain pages are bare paper.** An edge tab marks each part of the book.

### Newspapers (`kind = "paper"`)

First built for the Chair-ness paper (`~/Code/chair-ness/paper`), for the
tabloid at printnewspaper.com: 260 × 370 mm on 60 gsm newsprint, digital
inkjet at 600 dpi, CMYK, a multiple of four pages from 4 to 48, any quantity
from one copy.

- **Pages are composed, not flowed.** Each page (or spread) is a small HTML
  file in `pages/`, listed in `order.txt`, laid out on a column grid
  (`[paper] columns`, default 4, with `.span-N` and `.cols-N`). Running text
  comes from Markdown with `<article data-md="../text/essay.md">`, through
  pandoc, with the same typographer's marks as the poems. `data-until`
  stops a draft at the line where its notes start.
- **Stories don't jump.** A piece fits its page or spread, and anything long
  runs on to the next page the way a poem does. No "continued on p. 6":
  WeasyPrint has no box-to-box flow (CSS Regions).
- **Long running text stays out of a grid.** WeasyPrint can't break a grid
  item across pages (it crashes), so text that might run over goes in
  `.cols-N` after the grid, not inside it.
- **Single pages, in reading order, no bleed.** The printer imposes. Every
  edge keeps 10 mm of white, the press's technical margin, except across
  the fold of a spread; the build warns about any margin under that.
- **A spread is one wide box on two pages** (`spread` in `order.txt`). Only
  the middle sheet is one piece of paper, so the build warns when a spread
  is anywhere else: something across that fold would print on two sheets.
  It also says how far a spread runs past its foot, since the rest is cut.
- **The paper is the ground.** Newsprint replaces the kit's warm ground; no
  tint is printed over it.
- **Text and rules are black ink only** (`device-cmyk(0 0 0 1)`), the
  sharpest a press prints. No gray text: newsprint is darker than the kit's
  ground and softens type, so a muted gray that passes on screen can fail on
  paper.
- **Large dark areas are four-color black** (30/30/30/100), and there are
  no flat gray or black-ink tint fills. An inkjet press bands on flat areas
  of one ink. Structure comes from rules, as everywhere else in the kit.
- **Black and white is a look, set at build.** Photos stay in color at the
  source; the build makes the press copy: black and white, then CMYK
  through the CMYK profile (four inks hide a clogged nozzle, which shows as
  a streak in a black-only image), capped at about 300 ppi across the page.
  `[color] mode = "color"` keeps the color instead. Color is four tokens
  (`--ink`, `--black`, `--accent`, `--paper`), with the accent equal to the
  ink in gray mode, so going to color after a proof changes `book.toml`
  and no layout.
- **Photos under 200 ppi at their printed size** are listed by the build.
- **Captions and labels are 0.8 of the text size**, 8pt at 10pt text. The
  printer's floor is 7–8pt.
- **Contents puts the page number first**, then the title: no leaders, no
  eye-travel across the measure. An untitled poem is listed by its first
  line in italic.

The booklet PDF is imposed two-up for saddle stitch: print double-sided,
flip on the short edge, fold, staple. It does not correct for creep.

### Shelves (`kind = "shelf"`)

First built for *A Library* (`~/Code/library/book`, 2026-11-26): the 439
books in library.wjerk.shop's catalog, drawn as spines on one shelf, A to
Z, half letter, published at bjornmeansbook.com/a-library.

- **Planned by spread.** A shelf runs the width of a spread, straight
  through the fold, at the same height on every page, so it reads as one
  shelf from the first spread to the last (`mode = "endless"`), or as one
  bookcase two shelves high per spread (`"wall"`). The spines can cross
  the gutter because they're a gesture, not text to read (Bjook: "A
  gesture can cross the fold").
- **Drawn to scale from the data.** Heights and thicknesses come from the
  catalog; a title that won't fit drops its subtitle, then cuts back to
  its last whole word with an ellipsis.
- **Every word is a text file.** The essay, colophon and back cover are
  Markdown beside `book.toml`; counts and dates fill in from the data
  (`{books}`, `{date}`, `{sizes}`). Check every claim against the data: the
  first draft said "I measured some with a ruler" when the data had no
  measured books.
- **The running line** (`[shelf] running`): one line of type across the top
  of every shelf spread, sized by measuring the type so it starts on the
  first spread and ends on the last. It breaks at spaces wherever the paper
  is cut and runs on wherever it isn't. After Jerome Agel's paperbacks with
  Quentin Fiore (*I Seem to Be a Verb*, 1970), an inspiration more than a
  rule.
- **The cover shows the whole collection at once**, every book packed into
  one bookcase at the largest scale that fits, with the title and back text
  on label cards (the website's shelf label, in print). Inside, the book
  walks the shelf.
- **No page is only padding.** The page count is padded to even so the
  colophon lands last; the padding page became a picture page instead of
  a blank.
- **Outputs:** pages in reading order (to look at and share), the same as
  spreads, and the cover; with `[riso]`, a master per drum and the French
  fold (below). `bjook site` gives the book a page: the cover, every spread
  in one row that scrolls sideways, and every file to download, riso
  masters included.

## Book documentation: a finished book on the web

How a made book is shown once it exists: a catalog card, a book page, a
case study. Bjook's `site` is the book read on screen; this is the book shown
as an object. Taken from Set Margins' catalog (setmargins.press/books,
2026-11-30), translated into the kit's tokens.

- **Every book gets a number.** Assigned in order, never reused, never
  renumbered. It sits top left on the card and hangs in the margin on the
  book's page, set like a folio. It is the book's ID in URLs and file names
  too (`/books/007/`, `007-cover.jpg`).
- **One cover shot: flat, front-on, centered, true proportion.** Every cover
  sits on the same ground at the same height cap, so a 4.25in book is
  visibly smaller than an 8.5in one, and a strip stays a strip. The empty
  space around it absorbs the difference. Not a lifestyle shot, not a hand
  holding it, not a 3D render.
- **Depth lives in the photograph, not the page.** If a cover needs to read
  as an object, the shadow is shot or baked into the image file. The page
  stays flat: no `box-shadow`, no radius, rules and space as everywhere
  else (Set Margins' covers carry a soft shadow; their CSS has none).
- **Then the spreads.** The book page runs cover, then interior spreads at
  the same angle and ground, in reading order. The spreads are the argument
  that it is a book and not a poster.
- **A fixed two-line caption.** Title over author on the left, the fact
  that changes (price, status, year) over the action on the right. Every
  card, no exceptions. A title cut with an ellipsis keeps its full text in
  the markup (`title` attribute is not enough; put it in the link's
  accessible name).
- **Status is one word, top right.** *Forthcoming*, *New*, *Out of print*.
  It is the only color the catalog itself spends, and it uses the accent or
  a named status token, never a fresh hue. Check it: Set Margins' purple
  *Forthcoming* (#C241FF on white) is 3.82:1 and fails AA at 16px. Their blue
  *New!* is 7.61:1. Color is never the only signal; the word carries it.
- **A spec line, always.** Trim size, pages, binding, paper, printing
  method, edition and run, year, ISBN when there is one. It reads as a spec
  sheet, not sales copy, in the order a printer would ask for it.
- **Keep the original script.** A bilingual or non-Latin title is shown
  whole, at full weight, not romanized and not demoted to a subtitle.
- **Alt text describes the cover**, not "book cover": the type, the image,
  the color, what a sighted reader gets at a glance.
- **The interface steps back.** The covers carry the color; the chrome is
  the kit's ground, ink and rules. A catalog page should look calm with the
  images turned off and loud with them on.
- **Mobile first, as always.** The card grid is one column at base and
  wraps by width; the book page stacks image over text. Set Margins'
  desktop split (images left, text right) is a `55rem` layer, not the
  starting point.
- **Lists are type, not thumbnails.** An index of people or titles is large
  set names between full-width rules, with an A–Z jump bar above
  (setmargins.press/people). It loads nothing and scans fast.

## Transparency: the receipt

Show what a piece cost, what it's made of, who got paid and what it put
into the air. The working file is `transparency.md` (ideas, sources, the
method, the first draft for *A Library*, the library's fields). The rules
so far:

- **Two receipts.** What I make gets a production receipt (materials,
  process, run, cost, who got paid, carbon). What I collect gets a
  provenance receipt (where it came from, how, what it cost, what the
  collection earns). bjornmeansbook.com and the case studies carry the
  first; library.wjerk.shop carries the second.
- **Every count is dated.** "571 books, 2026-11-30", never a bare 571.
  Catalogs move; a number without a date goes stale and lies.

- **A spec line on the object, not a page in a corner.** Same columns on
  every book, case study and product, in the order a printer would ask.
  Patagonia moved theirs onto every product page; that's where it gets
  read.
- **One method, published once, linked from every line.** It names its
  boundary, its emission factors and their sources, and what it leaves out.
- **Reused material counts as zero fiber.** Its making was charged to its
  first life. The method should reward printing on paper that's already
  waiting.
- **Ranges, not decimals.** And publish the bad numbers too.
- **The website is an object too.** Its page weight sits in the spec line
  (see "Images: Weight, shown").
- **Open about one thing doesn't excuse closed about another.** Carbon
  numbers next to a hidden balance sheet is a costume.

## Risograph

A starting ideology for riso printing, from *A Library* (2026-11-26), on
the MICA riso.

- **Give the second ink a reason.** In *A Library*, black is the record
  (the data, the structure, the text) and green is the voice (the quote,
  the mark, the picture, and the spines of the books the essay names). That's this book's logic, not a rule: each piece
  finds its own. The green is a callback to *I Seem to Be a Verb*, whose
  giant sentence through the spreads the running line references; it isn't
  a house second color.
- **Accent comes from better material, not a highlight.** Visual interest
  from a better quote or a better image beats coloring part of the record
  to have something colored (see the tell "A highlight with no reason").
- **Keep the second ink away from the black**, so registration doesn't
  matter: its own band, its own page. When the two have to meet,
  **overprint** instead: the second ink as a plain block under the black,
  which prints its line work and type over it as usual. Each drum is whole
  on its own, so a slip only moves the block under lines already there.
  *A Library*'s green spines (2026-11-27).
- **French fold for one-sided printing.** Each leaf is two facing pages
  side by side, printed on one side and folded at the outer edge. Nothing
  has to back up, and wet ink never touches the back of the next sheet.
- **Print on paper that's already waiting** (Ethos: reuse collected
  materials first). Old one-sided sheets go blank side out; the old
  printing folds inside the leaf. One 11 × 8.5 leaf
  centered on old 11 × 17 leaves room for the riso's unprinted edge (about
  ⅕in) and the cuts.
- **Masters are always black**, one per drum, from the same layout so they
  register, with a preview in the real ink colors. Screen colors for riso
  inks are stand-ins (green `#00A95C`, gold `#C2A14D`), kept in each book's
  `book.toml`, not the kit: riso is one output method among several.
- **Colored paper is a master like any other.** *A Library*'s cover is
  gold ink on black paper, mastered black on white; what's white on the
  master is the paper showing. Thin rules go a little heavier (0.6pt)
  for a pale ink on a dark paper.

### Essays (`kind = "essays"`): content picks the typesetting, not a person

Chapters whose typesetting is computed from each chapter's own prose, not
chosen per chapter by hand. First built as its own standalone pipeline
against `lectureScripts/booklet-new-design-commons` (nine essays on
tools, culture and ecology as commons) before the shared bjook machinery
(fonts, `@page`/margin boxes, the preview, snapshots) made it worth
folding in as a fourth kind. Unlike poems, essays lean on pandoc for real
prose — footnotes, blockquotes, tables.

The brief this answers: *typeface and page template should shift chapter
to chapter, driven by the content itself.* First attempt made every
numeric property continuous — leading, margin, indent, all lerped between
two invented endpoints per chapter. Wrong in a specific way: a continuous
dial only ever produces dial-sized differences. Turning a knob doesn't
make a different machine. What reads as *meaningfully* different is a
different **system** — different grid logic, different alignment,
different relationship between type and page — so the top-level choice
has to be discrete, and it isn't invented:

- **Manutius** (the Aldine press, Venice, ~1495-1515): justified,
  hyphenated, tight, serif, single narrow column, a rubricated accent
  standing in for the hand-colored capitals Aldus's printers left space
  for. The default — most essay writing is discursive, citation-or-
  quotation-leaning prose.
- **Brockmann** (Swiss International Typographic Style — Emil Ruder,
  Josef Müller-Brockmann, ~1950s-60s): strict grid, flush-left
  ragged-right — Ruder and Müller-Brockmann both argued justification
  distorts natural word rhythm, not a fallback choice — sans-serif only,
  hierarchy from weight alone, a large grid-module numeral as the one
  structural flourish. Picked when a chapter's instructional-label
  density outscores its apparatus (footnote + quotation) density.

Five metrics, computed from each chapter's text and normalized against
the book's own range (not fixed thresholds — the same essay reads
differently depending what else is in the book with it), decide the
template and then modulate *within* it:

- **Direct address** (second-person pronoun + question density) → the
  Manutius h1 rule weight, within-template only.
- **Sentence rhythm** (average sentence length) → leading; in Brockmann,
  also the exact paragraph gap (one full line-height, so a paragraph
  break reads as a real line-return, never a sliver of space — indent
  and inter-paragraph margin are two different, mutually exclusive ways
  of marking a new paragraph, not two ends of a dial, and blending them
  continuously leaves *both* a partial indent and a partial gap at any
  point between the extremes, which is neither convention).
- **Chapter length** (word count) → title size.
- **Instructional density** (`**Bold-lead**` paragraphs per 1000 words)
  → half the template decision, and within Manutius, the accent color on
  that leading bold phrase.
- **Apparatus density** (footnotes + blockquote share) → the other half
  of the template decision, and within Manutius, outer margin width —
  Tufte-style space reserved for citation/marginalia, not filled in yet,
  on the chapters that lean on outside material. The widening is added
  to the book's own `[page] outside` margin (0 to 0.6in), never an
  absolute width, so the same rule holds on a 6×9 booklet and an
  8.5×11 collected volume. On a letter page the base margin itself has
  to be wide (1.75in in `lectureScripts/books/encyclopedia`) or a single
  Manutius column runs to ~100 characters.

Recurring ideas across chapters (`themes.txt`) get linked back to the
chapter they started in, once per later chapter — not every repeat, one
nod per chapter is a signal, ten is noise — with the actual printed page
number computed at render time via WeasyPrint's `target-counter()`, same
mechanism as the table of contents.

What this deliberately doesn't do: invent a typeface pairing (the kit's
OFL-only, self-hosted rule applies here too — Manutius/Brockmann
differentiate through weight, spacing, margin and column, not by
swapping in unlicensed display faces); auto-resolve a chapter whose
`status: canonical-elsewhere` flags an unresolved editorial decision
about which draft wins (render a placeholder naming where the real text
lives instead); or hand-pick a chapter's numbers when they look wrong
(fix why the text scores that way, or move the lerp bounds — don't
special-case one file).

**A book drawn from a source that keeps changing is dated by its
source.** `[essays] source` names the git repo the book is drawn from;
the edition's date is that repo's last commit (or `[essays] date` by
hand). The date sits under the author on the title page, `{date}` and
`{commit}` fill in anywhere in a chapter, and the PDF is named
`<slug>-<date>.pdf`, so editions sit side by side instead of overwriting
each other. Same idea as *A Library* carrying the date of its catalog.
First used for *Wjerk Design Systems* (`~/Code/wjerk-design-systems`),
the field guide to this file, drawn from this repo (2026-12-03).

**Examples in a chapter don't count as its prose.** The five metrics
read the chapter with fenced code, HTML tags and inline code taken out;
an example's visible text stays in. Before this, a chapter of drawn
swatches and specimens scored as 38-word sentences of markup
(2026-12-03).

### Variable books (`kind = "variable"`)

Plain text pages in a variable font, a different instance on every page
(first try 2026-12-11, not yet seen on paper). Half letter, Amstelvar at
10/14pt, ragged right, no pictures, the axis values printed at the foot.

- **Each axis cycles on its own**, `[low, page one, high, pages per cycle]`,
  with unequal cycle lengths, so neighboring pages are close and the book
  drifts rather than jumps.
- **Size, leading and margins hold still.** Only the font moves, so line
  length and the words on a page change because of it.
- **Chrome sets this kind, not WeasyPrint.** A page's axes have to be known
  before its lines break. It prints a static cut of the font per page:
  Chrome writes a variable font into a PDF as Type 3, which printers refuse.

## Slideshows / unattended players

Auto-advancing decks meant to run unattended for hours (a gallery
projection, an ambient background piece) carry obligations beyond a
normal web page, on top of the reduced-motion and dwell-time rules
already under "Motion" above. First built for `~/Code/chair-ness`, the player
now lives in this repo at **`tools/slideshow/`** and is shared across
archives (see its README to run it); the
**ambient two-layer pattern is the default to reach for** — images hard-
cut on one layer, text surfaces over them on opaque, rotated panels — not
just one option among several. `slideshow-template.html` in this repo is
the generalized, drop-in version: no build step, edit the `CONFIG`,
`IMAGES`, and `TEXTS` values at the top of its `<script>` directly.

- **One generator, several outputs via composable flags**, not several
  near-duplicate scripts, if a project needs more than one build of the
  same deck (e.g. a local-asset build and a hotlinked/publishable one).
  `tools/slideshow/build_slideshow.py` produces four builds
  (local-image / hotlinked-image × single-slide / two-layer-ambient) from
  two independent flags (`--hotlink`, `--ambient`) that compose, so a
  content change (editing `quotes.txt`) has exactly one script to re-run
  correctly, not four. `slideshow-template.html` doesn't need this — it
  has no build step, so there's nothing to keep in sync across builds in
  the first place.
- **Sizing**: pin the box (`width/height: 100%`) and let `object-fit:
  contain` scale into it — see "Images: Sizing" above. Cap upscale of
  small source images (chair-ness caps at 2.5x) rather than blowing a
  150px thumbnail up to fill a projector.
- **Fonts stay linked (self-hosted `@font-face`, normal file on disk) by
  default** — same as everywhere else in the kit. Embedding a font as
  base64 is a narrow fix for a specific problem, not a slideshow default:
  reach for it only when the build must be one self-contained file with no
  guaranteed network (a projector with no venue wifi) or must travel as a
  single copy to somewhere that can't also hold a `fonts/` folder (chair-
  ness's build gets copied into `a.wjerk.shop` as one file). If neither
  applies, link the font file normally. When it does apply, budget the
  embed against total asset weight rather than treating it as free —
  chair-ness's 33 embedded OFL families cost ~1.6 MB against ~33 MB of
  images, under 5% — and ship a flag to fall back to the system font stack
  when it isn't worth it. Convert to woff2 without subsetting: under the
  OFL a subset is a modified font, which trips the Reserved Font Name
  clause most Velvetyne faces carry.
- **Loud faces take short quotes only.** When the type rotates quote to
  quote, mark each face text or display. Display faces (blackletter,
  script, hairline, very wide) only take quotes under a length threshold
  (80 characters in the shared player); a long quote passes over them to
  the next text face. Rotation still never repeats a face back to back.
  Without this, a display face eventually lands on the longest paragraph
  in the file and it becomes unreadable on the wall.
- **Credit the type, and point at where to get it.** Every quote carries a
  small "Type: Spectral 500, Production Type (SIL OFL)" line: face and the
  weight or axis value actually shown, designer or foundry, license. On the
  deck it takes the image caption's bottom-left corner and the name links to
  the download page; on the ambient card it's plain text at the foot of the
  panel (the card takes no clicks). Set in the base stack and the caption
  credit's dim brown-4 (7.06:1, AAA). It's the "TYPE:" credit convention
  from the decks, applied per slide, and it treats the rotation as a
  showcase of the libre commons: anyone who likes a face can go and get it.
  Designers come from each font's name table or google/fonts METADATA.pb.
- **One slot per family; the family steps through its weights.** A family
  with many weights gets one place in the rotation, and each time that
  slot comes round it takes the next weight (or width, or axis value).
  Nine Overpass weights as nine slots would make the deck read as
  Overpass. Prefer the **variable** file when a family has one: a single
  woff2 carries the whole axis, where statics cost one file per weight.
  Take Google's Latin subsets only for families without a Reserved Font
  Name; for an RFN family (Astloch) convert the full upstream file.
- **Bound memory for a long-running DOM.** Don't leave every slide ever
  shown sitting in the DOM — decoded bitmaps accumulate for as long as the
  tab stays open (chair-ness measured ~2.6 GB uncapped for its image set).
  Keep only slides within a small radius of the current one; tear the rest
  down and let their images release. Preload the next few images off-DOM
  (`new Image()`, cache-only) so a slide is decoded before it's shown, not
  while it's shown.
- **Degrade instead of stalling.** An image that fails to load gets marked
  broken and skipped, not left holding the slide for its full dwell time.
  A backgrounded tab pauses (`visibilitychange`) instead of racing ahead
  while nobody's watching, so it doesn't come back out of sync with the
  room.
- **Caption/metadata provenance**: derive captions from fields on the
  source item itself, in a fixed precedence order (chair-ness: an
  authoritative external source first, then the item's own title, then
  its description), never by pairing an item with whatever happens to sit
  next to it. Suppress machine-generated junk (filenames, CDN query
  strings, bare UUIDs, scraped page titles like "403 Forbidden") — no
  caption beats a wrong one.
- **Hotlinking third-party images carries real risk**: a source may 403
  any foreign `Referer` (chair-ness measured this against
  `collection.design-museum.de`, 6/6), so a "distributable, no local
  copies" build can silently lose exactly the images that matter most.
  Confirm cross-origin hotlinking actually works on that host before
  designing a build around it, and prefer sources whose own CDN is meant
  to be hotlinked (an image upload) over a link/screenshot capture of
  someone else's page.
- **A live are.na channel can be the deck.** The are.na v3 API answers
  browsers directly (`Access-Control-Allow-Origin: *`, guest limit 30
  requests a minute, 100 blocks a page), so a player can read a channel
  each time it opens instead of baking a snapshot: reorder blocks on are.na
  and the show reorders. `sort=position_desc` is the order the channel
  shows on are.na, top-left first. First built as `~/Code/wjall`
  (2026-11-05). Its authoring rule: a text block sits over the image right
  after it, on an opaque tilted card; text followed by text plays as a full
  text slide; an image with no text before it plays alone. This is authored
  adjacency, chosen by whoever arranges the channel, so it doesn't conflict
  with the caption rule above: captions still come only from the block's
  own fields.
- **Space means different things by pacing, on purpose.** In a show you
  advance yourself, space moves forward (like the DI200 decks and every
  presentation app). On a timer, space pauses, so a press never pushes a
  wall piece forward. Arrows step in both, and pause the timer when they do.
  Page Up/Down step too, because that's what most clickers send.
- **A fetched archive is a cache, not a deliverable — ignore it before the
  first commit, not after.** These players are usually fed by a script that
  pulls someone else's channel down to disk (`chair-ness/scripts/
  fetch_arena.py`, re-runnable, skips what it already has). That image
  folder can be rebuilt from one command, so it never belongs in git.
  chair-ness ignores `images/`, `links/` and `vitra/` from the start. The
  second project built this way, `WritingPlanning/gd420/exhibiting-ness`,
  didn't — 638 images, 268 MB, committed and pushed before anyone noticed,
  taking `.git` from 4.8 MB to 263 MB. A `.gitignore` alone can't fix that
  after the fact: the blobs are already in history, and getting them out
  meant a reset, a re-commit and a force-push over a published branch.
  Write the ignore rule when the directory is created.
- **What does belong in git**: the fetch and merge scripts, the manifest
  CSVs (small, and they're the provenance record — block id, title,
  description, source URL, local path), the text file the panels are
  written in, the README, and the built self-contained HTML. For
  exhibiting-ness that's 22 files against 654, and the four built decks are
  1.6 MB of it — worth keeping precisely because they're self-contained and
  are what actually gets projected.
- **A second project reuses the generator; it doesn't fork it.** When
  exhibiting-ness needed the same four builds from a different archive, the
  fix was three backwards-compatible flags on chair-ness's existing script
  (`--root` for the archive directory, `--title`, `--channel-label`) plus
  making its project-specific metadata file optional — not a copy of 46 KB
  of player code to maintain in two places. Fonts keep resolving from the
  script's own repo while content comes from `--root`, so the tool travels
  and the data stays put. Rebuild the original and diff it after any such
  change: chair-ness's two builds came out byte-identical, which is what
  made the edit safe to keep.

## Slide decks: talks vs. teaching support

Two different genres of slide deck show up across `reference/` (25
lecture PDFs, 2010–2026), and treating them the same is a mistake — a
talk deck earns the whole "full-bleed everything" treatment below, but a
teaching-support deck (screenshots, side-by-side comparisons, reference
material meant to sit in front of students) stays plain and functional on
purpose. The split is by genre, not by date: `WorkingTeachingLecture`
(2023) is as plain/white/bordered as `Entropy` (2010, no images at all),
while `FreeOpenCulture` (2021) already has the full expressive talk-deck
look that `Copyright` / `NewDesignCommons` / `Semiotics` / `FutureCone`
(2026) intensify rather than invent. Check which genre a deck is before
reaching for the rules below.

**Canvas: 16:9 or 16:10, always** — maximizes full-screen view on
whatever the room's projector or a laptop lid actually is.

**Full-bleed is a hard rule for talk decks**: images bleed to all four
edges, tilted/cropped compositions rather than centered or letterboxed —
a deliberate departure from "pin the box, `object-fit: contain` scales
into it" elsewhere in this doc, which is for an image inside a page
layout, not a full-canvas slide. Title/section-break slides get the
busiest version: a full-bleed collage (photo, engraving, or shape
confetti) under a large headline, often tilted to follow the image's own
diagonal.

**Text: short and aphoristic, never a restated sentence.** Slide text
should not repeat what's being said out loud — it either cues the speaker
on where the talk goes next, or illustrates/metaphorizes the point being
made. A quote/aphorism slide pairs a full-bleed photo with an opaque card
(tilted a few degrees, per "Typography: rotation as an accent" above)
holding one or two short lines plus attribution — never a paragraph.

**Illustration over exposition — the working techniques, not just the
principle:**
- Literalize a pun or term visually, sometimes twice in a row for the
  joke to land ("cat burglar" over a cat silhouette, then over an actual
  roof-burglar photo).
- Diagram a concept as a photo-to-photo bridge rather than a caption (a
  1999 headshot → a widening cone → a product photo, one arrow, no
  exposition text — the "futures cone" idea, unstated).
- A mascot delivers a wayfinding instruction instead of plain UI text (a
  cartoon character "speaking" a QR code).
- A closing slide can be pure image, no text at all, when the visual
  carries the whole gesture (a line-art Earth on black, nothing else).

**Typography and color, in practice:**
- Typeface varies slide to slide, matched to the image's mood — the same
  "vary project to project, license is the constant" ethos as the kit's
  typography rules, applied within a single deck instead of across
  projects.
- **Not Belgika** (OSP, OFL). Kristian doesn't like it and sees no reason to
  use it in his decks (2026-12-01). It stays in the library in case a project
  has a conceptual reason for it someday.
- All-caps for short punchy labels; word-level color-highlighting for key
  terms within a longer line.
- Two color modes recur, not blended on one slide: full-color photo
  background with text set directly on top (no gradient scrim — legibility
  comes from an opaque card or tonal matching, same as "Type over images"
  above), or a black background with one or two saturated accent colors
  for data/closing slides. A cream/off-white "paper" ground is the
  recurring choice for text-forward slides, in both the oldest and newest
  decks sampled.
- A tiny credit line in a bottom corner of every image slide — "TYPE:
  [fonts used]" / "IMAGE: [source, license]" — is a real, portable
  convention worth keeping, not a one-off.
- The vintage-engraving/mascot-collage device (a Victorian etching or a
  cartoon character composited onto a real photo or screenshot) recurs
  from 2021 through 2026 — this is the "Images: Style" Victorian-etchings
  note above showing up as an active compositing technique, not just a
  sourcing preference.

**Pacing**: a talk deck changes visual mode (image/quote → image/title →
clean diagram) roughly every 1–3 slides rather than settling into one
mode for a run — a plain white-background diagram slide reads as a
deliberate reset, not a lapse.

This is about designing the slide canvases themselves (Keynote, Figma,
whatever produces the deck) — it doesn't change
`slideshow-template.html`, which is a different genre again (unattended/
ambient, no speaker in the room) and is already canvas-agnostic: images
`object-fit: contain` into whatever viewport they're given.

## Presentations: how the Figma file is built

Everything above describes what a finished slide looks like. This is about the
file. Working conventions across all 19 pages of `AY26 Lectures and
Presentations` — roughly 2,100 frames, dumped 2026-09-02 with
`lectureScripts/scripts/figma-slides.py`, which pulls a page to markdown so the
deck can be grepped and diffed without opening Figma.

**One flat canvas, sections as rows.** Not a linear stack of slides. Sections
are horizontal bands at a fixed `y`; slides step left to right in `x`, about
2000px apart for a 1920px frame. A talk deck runs 13–17 rows for 90–120 frames
— six to eight slides per section. Zoomed out, the canvas *is* the outline.

**The frame name carries section and position.** Two schemes in use, doing the
same job:

- `<n> <Section Name> <nn>` — `2 Future Cone 09`, `4.1 Quick Examples 13`.
  Dominant in *Design For the Future Today* (71 of 91 frames), the earlier
  *Semiotics* (106 of 121), *Designing Preferable Futures* (80 of 103).
- A bare number whose leading digits are the section — `000`–`006`, then
  `100`–`105`, then `2000`–`2009`. Dominant in *Semiotics Fall* (109 of 113)
  and *DI: What is DI* (50 of 50).

Either way the trailing digits are build order. Frames still called `Frame 4`
or `Group 12` are unfinished, and they cluster — `Chair-ness` carries 26.

**Slides build by duplication.** A run is one idea, and each frame is the
previous frame plus one added element: `2 Future Cone 01`→`15` draws the axis,
then now, then the past, then the cone, then each band label, one per frame.
Animation by copying slides rather than by transitions — which is why it
survives export to PDF and why it works on someone else's projector.

Present in 15 of the 19 pages, and absent in exactly the four short
administrative ones. That is a third genre beyond the talk / teaching-support
split above: a faculty-meeting deck neither bleeds nor builds.

**Consequence worth knowing when writing.** Because sections are rows and runs
build, the deck is a readable outline of the argument before any script exists
— `lecture-some-semiotics/` had a finished 113-frame deck and an empty script
file, and the deck was the only record of the talk. It also means a run's *last*
frame is the finished slide; the earlier ones are the reveal, so read a run
bottom-up when you want to know what a section actually says.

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

## Layout: mobile-first, the browser's own flexibility

Base styles are always the stacked/single-column mobile layout, and wider
treatments layer on top. Beyond that, use the natural flexibility of HTML,
CSS and the DOM as much as possible: grids and flex rows that wrap and
rearrange continuously as the space changes (`auto-fit`, `minmax()`,
`flex-wrap`, `clamp()`), rather than a skinny column with empty space on
both sides. Add as many breakpoints as the design needs to stay smart,
and no more. Decided 2026-11-24.

**No overall page cap.** The page's content runs out to its side gutters
on any screen; grids and rows fill the width. Paragraphs keep their own
measure (about 40rem) so lines stay readable. The measure belongs to the
text, not to the page. First applied to Wjavelength, replacing a 72rem
centered wrapper (2026-11-24).

When a breakpoint is needed, `40rem` (tablet / two-column) and `55rem`
(desktop / widest treatment) are the conventional starting values. No
custom-media variables — the kit has no build step and needs to work as a
plain `<link>`, so these are documented values to reuse by hand, not a
variable to reference.

## Layout: a record as one table

For a long list of like things (a teaching record), one full-width table,
newest first, one line per entry, beats grouped lists: type, date and place
become columns, and links sit beside the title, not in a mostly empty column
of their own. Rules fall between years, not rows. Under `55rem` each row
stacks, title first; because that changes `display`, keep explicit
`role="table"`/`row`/`cell` so it stays a table to screen readers. First used
on teaching.kristianbjornard.com (2026-12-19), after designforthe.net.

## Layout: a talk as an essay with slides

A talk turned into a page reads as running text, with the slides alongside as
illustration, not one row or card per slide. A short measure (about 38rem) on
the left; on a wide screen each passage's slides float into the remaining
width, the lead slide of a long passage large and the rest small. A slide with
no words joins the passage before it, short passages merge, and headings start
new ruled sections. On a phone the slides sit above their words. First used on
teaching.kristianbjornard.com talk pages (2026-12-19).

## Layout: the spread, two archives side by side

A candidate pattern, not shipped yet. Two columns that scroll on their own
on a wide screen, read side by side like a newspaper spread. Source:
haroldbennett.co.uk (looked at 2026-11-30): design work on the left,
writing on the right, one page, no navigation.

**Use it only when the two columns talk to each other.** Making beside
writing (the shirt and the essay behind it). Upstream beside downstream
(the Jones Falls sign: wetland and harbor). Claim beside evidence (a
syllabus and the student work). In beside out (Wjorth: income and
spending). Source beside output (a reading list and the issue it fed). Two
unrelated lists get one column. Same instinct as "Signatures": the layout
comes from the content's own metaphor, not from wanting two columns.

**The HTML order is the mobile order.** On a phone the spread stacks into
one long column and the two scrolls go away. Write the HTML in the order a
phone reader should meet it, and let the grid place the columns on wide
screens. Never reorder with `order`, `grid-template-areas` or
`column-reverse` to fake it: screen readers and the Tab key follow the
HTML, not the screen (WCAG 1.3.2, 2.4.3). `reading-flow` would fix that,
but it is Chromium-only so far. Put a jump link to the second column at the
top of the stack so it isn't buried thousands of pixels down.

**Independent scroll only from `55rem`.** Below that, one scroll. Each
scrolling column is a landmark (`<section aria-labelledby>`) with
`tabindex="0"`, so a keyboard can reach and scroll it, and it takes the
kit's focus ring. `overscroll-behavior: contain` stops a column's scroll
from dragging the page.

```css
.spread { display: grid; gap: 3rem; } /* 48px, on the 6px grid */

@media (min-width: 55rem) {
  .spread { grid-template-columns: 1fr 1fr; height: 100dvh; }
  .spread > section { overflow-y: auto; overscroll-behavior: contain; }
  /* HTML is in mobile order; place the columns here. */
  .spread > .first-on-wide  { grid-column: 1; grid-row: 1; }
  .spread > .second-on-wide { grid-column: 2; grid-row: 1; }
}

.spread > section:focus-visible {
  outline: 0.25rem solid var(--color-accent);
  outline-offset: -0.25rem;
}
```

**Captions like a museum label.** Each entry: title, then a spec line
(format, client or maker, size, year; for objects, material and carbon),
then the story. The spec line is `.caption-muted`. Matches "Book
documentation" and "Transparency: the receipt".

**Section heads as rules.** A 1px rule above and below each column's head
(`border-block: 1px solid var(--color-border)`), per "Structure: rules,
not chrome".

**Display size: ASK ME.** The source sets its column heads far past the
type scale, tight-tracked, running off the screen edge. The kit's largest
rung is `--text-3xl` (48/54), on the 6px baseline grid ("Typography:
baseline grid"). Options: (a) stay on the scale, `--text-3xl`; (b) add one
display rung above it, still on the grid; (c) a `clamp()` display size
outside the grid, only for the spread's column heads. A head that runs off
the screen clips its own words: keep the full text readable, either by
letting it wrap below `55rem` or with an `aria-hidden` display copy beside
the real heading.

Not borrowed from the source: its emoji ("Tells") and its pure black on
white (the kit's ground is cream and ink).

## Layout: stacked sheets (candidate, not shipped)

Drafted 2026-12-02. For wide screens. Each sheet is one level, broad to
specific, and each leaves an edge showing. Source: post.design.

**Use it when levels nest.** Map, then kind, then page. Three at most.
For two columns that talk side by side, use "the spread" instead.

- Depth means specificity, not click history.
- Each edge is a real link or button with a visible label, 44px or wider,
  with the kit focus ring.
- One ground for every sheet. Square corners. An ink rule marks the edge.
  No shadow.
- No motion required. Any transition is off under reduced motion.
- HTML order is phone order. On a phone, edges become top tabs.
- Static first: one page per level, plain links, no client JavaScript.

**Huge heads: ASK ME.** Liked on post.design. Open: (a) stay at
`--text-3xl`; (b) add one display rung on the 6px grid; (c) `clamp()` for
sheet titles only.

## Notes: marked by kind (candidate, not shipped)

A highlighted phrase says there is more, and what sort. The mark and its
note share a color. Reuses the kind tints in "Color: tints behind text".

| Kind | Mark fill | Note rule | Label | The note shows |
|---|---|---|---|---|
| Someone else's words | yellow-2 | yellow-6 | Quote | quote, who, source |
| A thing | cornflower-2 | cornflower-6 | Object | image, maker, year, material |
| A person | orange-2 | orange-6 | Person | name, one line, links |
| A definition | gray-2 | gray-6 | Term | one or two sentences |

- Your own pages are plain underlined links. Color is for what was brought in.
- Color never carries the kind alone. The note has a written label, and the
  mark has the same label in its accessible name.
- Four kinds is the ceiling.
- Wide screen: the note sits in the margin. Phone: a sheet from the bottom.
- Opens by tap, click or keyboard, never hover alone. Esc closes it.
- Try the native `popover` attribute first (no script). Every note links to
  its full page.

Measured (`scripts/contrast.py`), light mode: `--wjerk-black` on the fills,
yellow 10.06, cornflower 9.81, orange 9.44, gray 10.04. Step-6 rules on
`--wjerk-white`: 7.20, 7.38, 7.71, 7.34. Dark mode: not yet measured.

## Rooms: one shell, many rooms

Drafted 2026-12-07 from a study of robinsloan.com. The skeleton is the
same on every page: header, three nav items at most, `<main>`, footer.
What changes from room to room is its color set and its display face.
A room is a section of a site with one kind of content (the journal, the
essays, the index). Being tested first on kristian.bjornard.com (risky)
and then teaching.kristianbjornard.com (stable).

**Shipped** on kristian.bjornard.com, 2026-12-08: `.frame` and `.panel`
in `kit.css` ("frame and panel"). The rest of this section stays a
candidate until a second room uses it.

**A page is a surface on a ground.** The frame is a picked set on
`<html>`; the panel is a second picked set on `<main>`. It reads like
paper on a desk. The frame is thin. Nav lives on the ground, outside the
panel. Each region keeps its own contrast, so nothing on the panel is
checked against the frame, and the reverse.

**Every element has a job a reader would name.** If the reader couldn't
say what a thing is for ("the date", "the way home"), it goes. Sloan's
home page has three nav items and one directory. Check: list each
element on the page with its job; a blank is a cut.

```html
<html lang="en" data-set="blackout-neon">
  …
  <main data-set="butter-jam">…</main>
```

Check:

- Both sets are picked sets (`pick.py list`). Their text, muted and
  accent pass on their own grounds (`contrast.py`).
- The panel's ground against the frame's ground clears **3:1**, so the
  panel's edge reads without a shadow (WCAG 1.4.11, non-text contrast).
  `contrast.py pair <panel-ground> <frame-ground>`. Blackout-Neon around
  Butter-Jam: 18.97:1. Kiln-Spark (`red-6`) around Butter-Jam: 7.77:1.
- Text that sits on the frame (header, nav, footer) uses only the frame
  set's tokens. Text inside `<main>` uses only the panel's.
- Every set states its own `color-scheme`, light or dark, so form controls
  and scrollbars inside a light panel don't inherit a dark frame's.
  `color-scheme` is inherited, so without it Butter-Jam inside
  Blackout-Neon gets dark form controls. `pick.py` writes it.
- The frame is thin: about 6px (`0.375rem`, one grid unit) at every
  width, phone included.
- **Panel corners are square.** Tested live at 14px; a radius made the
  panel read as an app card, not paper on a desk. Square matches
  "Structure: rules, not chrome" and the stacked sheets. Decided
  2026-12-07. Check: no `border-radius` on `main` or the frame.

**Frame: Blackout-Neon to start.** Blackout-Neon frame, Butter-Jam
panel: panel edge 18.97:1. Kiln-Spark (`red-6`) stays the warm
alternative, 7.77:1 around Butter-Jam. Decided 2026-12-07, as a place to
start, not a final answer.

**One loud face, one quiet face.** A room uses one display face for heads
and one text face for reading, both from the roster and self-hosted. A
monospace face is allowed for code only. Check: count the families in the
room's `@font-face` rules and `font-family` stacks. Two, or three with a
mono.

- First room, kristian.bjornard.com (2026-12-07): **Fraunces** heads in
  the Butter-Jam accent `red-6` (`#8E2A2F`, 7.77:1 on `goldenrod-0`),
  **Libre Franklin** body. Tried and dropped: Bowlby One (too loud for an
  index page) and Playfair (too common).
- A head in the panel's accent is fine, because every picked accent clears
  4.5:1 on its own ground.

**Reading measure and hyphenation.**

- Body measure is 60 to 70 characters a line. Use `.measure` from
  `kit.css` (`31em`); not the page, which has no width cap ("Layout:
  mobile-first"). Check: count the characters in one rendered full line of
  body text, at desktop width. Not `ch`: it's the width of a zero, and in
  Libre Franklin `65ch` ran to about 93 characters (2026-12-08). Recount
  for another face and set `--measure`.
- `hyphens: auto` on body paragraphs inside `<main>` only. Never on heads,
  nav, links, labels, code, URLs or table cells. It needs `lang` on `<html>`: no
  `lang`, no hyphenation.
- Check: `grep -n 'hyphens' *.css` finds it only on the body-text
  selector, and `<html>` has a `lang` attribute.

**Body leading: 18/30.** The Sloan study liked line-height 1.6. At 16px
that's 25.6px, off the 6px grid ("Typography: baseline grid"). The
nearest grid fit: body text in a room at `--text-md` (18px) with
`--leading-lg` (30px), 1.67. Decided 2026-12-07. Check: body paragraphs
in `<main>` compute to 18px / 30px. Only reading text: labels, captions
and nav keep their own steps.

## Dates and places (candidate, not shipped)

**Every published page carries a date.** Show the year with five digits,
the Long Now way. Keep machine-readable values standard ISO.

```html
<time datetime="2026-12">December 02026</time>
```

- Five digits are for text a person reads. Never put a five-digit year in
  an attribute: `datetime`, URLs, file names, feeds and metadata stay ISO
  (`2026-12`, `2026-12-07`).
- Check: every page has at least one `<time datetime>` whose value matches
  `^\d{4}(-\d{2}){0,2}$`, and every year shown in text matches `0\d{4}`.
- Not yet tested: how VoiceOver, NVDA and TalkBack read `02026`. A screen
  reader reads the text, not the `datetime`. If one reads it badly, add
  visually hidden text with the plain year and hide the five-digit form
  from it (`aria-hidden`), rather than `aria-label` on `<time>`, which
  readers ignore unevenly.

**A place, by content type.** Journals, essays, case studies and the
colophon carry month, year and place. Everywhere else the place is
optional. A content-type default is checkable; "when the place matters"
isn't. The place comes from the page's front matter.

- Check: every page of those types has a dateline with a month, a year
  and a place.
- The dateline separator is a middle dot with a space on each side, the
  first a no-break space so the dot never starts a line:
  `December 02026&nbsp;· Baltimore`. Check: `grep -nP '\S·|·\S'` finds
  nothing in rendered text. Found missing on the teaching site
  ("Spring 2027· Maryland"), 2026-12-07.

**The colophon gives a reason.** Each typeface (name set in itself, with
designer and license), tool and style rule on the page gets one line of
why. Check: every family in the site's `@font-face` rules is named in the
colophon. Fonts are self-hosted, and each license is checked in
`libreFontLibrary/fonts.toml` before it ships; the license file ships
beside the font.

## Navigation: one bar, grouped, a second row for the group

An app with more than a few pages gets one site-wide bar in the layout, not
a button row hand-built on each page (Wjorth had eight pages with eight
different rows, and the only page that linked to everything was the
dashboard). Group the pages by the job they do, not one link per page: four
top-level links fit at phone width, seven don't. A group with more than one
page gets a second row, shown only while you're inside it. Pages keep only
controls that belong to them (a month stepper, a Print button); "back to
the dashboard" is the wordmark.

Built from the structure rules, not around them: a solid 1px border under
each row, square links, no fill or shadow. The current page is marked by
**weight plus a 3px underline in the ink color**, never by color alone, and
nav links use the full text color rather than the muted tone (the muted
tones are the ones that quietly fail contrast; ink on the ground measures
13.73:1). `aria-current="page"` on the exact page, `"location"` on the
group; the two rows are separate labelled `<nav>` landmarks. Link height is
44px. At phone width the wordmark and the theme toggle share the first row
and the links take the full row below; from `40rem` it is one row. First
built in Wjorth `app/` (2026-10-05); the site map lives in one file so a new
page is one line.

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

## Data on screen

From wjeather (2026-09-10), the first project where the kit carries data
rather than prose:

- **One variable per visual channel** — position, hue, texture. Two variables
  sharing a channel means neither reads.
- **Pink is the primary series,** a 2px line. A second series takes a hue no
  other layer uses *and* a dash (6/6, on the grid), so it survives grayscale
  and color-blindness.
- **Data tints sit inside the text budget** above, because the number and
  labels sit on them.
- **A big number scales to its card, not to the viewport.** Size a stat
  tile's amount from the tile's own width: wrap it in a size container
  (`container-type: inline-size`) and set `font-size: clamp(0.75rem, 13cqi,
  var(--text-lg))`, `white-space: nowrap`. Monospace digits are 0.6em wide, so
  13cqi fits about twelve characters (`-$100,000.00`) with room to spare, and
  the cap keeps it at full size when there's room. A fixed size with a
  breakpoint can't do this: four tiles at 640px are narrower than two at
  390px, so a breakpoint tuned for one breaks the other. Pair it with
  `break-words` on any text value (a category name) in the same tile. Wjorth
  KPI row, 2026-10-06.
- **Texture is line work:** wind as hatching, stars as stipple. The etching
  trope, and a way to add a variable without adding a hue.
- **The sky splits by day and night; falling weather doesn't.** In a
  weather encoding, conditions that are about light (clear, cloudy) get a
  day tint and a night tint, since a clear noon and a clear midnight really
  look different. Conditions that are about what falls (rain, snow, storm)
  keep one tint at any hour: "it's raining" is the fact, whatever the
  time, and a separate mark (the sunrise/sunset rule, below) carries day
  and night. It also saves tints: in light mode a night tint can't get
  darker than step 2, because the pink line drops under 3:1 on step 3, so
  a night version of a pale tint only gets grayer or shifts hue (wjeather's
  trial rainy night came out a brighter periwinkle, which reads as the
  opposite of night). In the key, show it as a table: By day | At night
  columns, the light skies in two cells, the falling weather spanning both,
  swatches touching with shared 1px ink lines (no gaps, so pale tints keep
  an edge against the page). wjeather, 2026-11-23: six sky tints.
- **A moment is a rule, not a tint.** When the thing to show is an instant
  (sunrise, sunset) rather than a span, draw a 1px solid rule edge to edge
  (in wjeather, Golden Rod for the sun: `goldenrod-6`, `goldenrod-3` dark), labelled in words ("sunset 4:42 PM") beside the time ticks, and drop
  any tick it would crowd. Snap the rule to the data's own grain (in
  wjeather, the hour break where the sky's color turns) and let the label
  carry the exact time. The picture is a painting of likely weather, not a
  timetable, and a rule off the grid would leave a sliver of mismatched
  color. Straight, solid and full-bleed, it
  can't be read as a data series (those curve) or as texture (hatching is
  faint dashes). wjeather, 2026-11-23: day versus night is better shown by a
  line than by giving every sky a second, night-time color, because the
  palette has few distinct pale tints left.
- **Anything drawn gets a spoken summary** for screen readers. Color and
  position are never the only carrier.
- **A progress bar is a bordered track and a flat fill,** square, no gradient
  or rounding. Fill is the primary data series (`--color-data-primary`, which
  already flips to pink-3 in dark mode); the track border is the text color.
  The amount is always stated in words next to it, and the bar carries
  `role="progressbar"` with `aria-valuenow`. Wjorth Baby Steps, 2026-10-02.
- **An abstract screen earns an on-demand key.** Sighted viewers get nothing
  from a spoken summary, and a system this compressed has to be learnable
  without being explained every day: a small `?` beside the other controls,
  opening a native `<dialog>` (focus trapped, Esc closes, focus returns).
  Never shown first — always one tap away. Draw the samples from the same
  tokens the screen uses, so the key can't drift out of sync with it.
  wjeather, 2026-09-11.
- **A plain-text numeric readout gets its own type texture, not just the
  body font at a smaller size.** wjeather (2026-09-20) added a humidity
  percentage under the hero temperature (`--font-display`, Basteleur) and
  set it in a self-hosted OFL monospace (IBM Plex Mono) instead of
  `--font-sans`. Same logic as texture-as-a-channel above, applied to type:
  the number reads as its own data channel — and fixed-width digits don't
  reflow the layout as the value updates. Colored with `--color-text-muted`
  (already verified against every sky-band tint, light and dark, per the
  "labels" contrast figures logged with each band above), not a new token.
  Reach for a mono face specifically for numbers that update in place; a
  static label has no reason to leave `--font-sans`.
- **Map a value so its everyday range gets most of the visible change.**
  A straight min→max mapping wastes the range when real data clusters at
  one end. wjeather's wind hatch (2026-09-26) ran line spacing linearly
  from 5 to 60 km/h. Everyday winds (6–20 km/h) moved it only 7px, so it
  read as constant, and only gales looked different. A square root on the
  normalized value (`t = √((v − min) / (max − min))`) spread 6–20 km/h over
  12px with the same end points. Use `t ** p` to tune it: a smaller `p`
  gives the low end more change. Log does the same for data spanning
  orders of magnitude. The curve distorts on purpose, so use it for
  at-a-glance or ambient encodings only. Never use it for bar lengths,
  axes, or anything read as an exact comparison. Related: any size drawn
  as an area (circles, squares) needs √ just to be honest, since area
  grows with the square of the radius.
- **One value may take two channels when one alone is too quiet.** This
  is the reverse of "one variable per channel" above: a channel still
  never carries two variables, but one variable can use two channels. The
  wind hatch gets both closer and darker as the wind strengthens (spacing
  36→6px, opacity 0.25→0.4), both driven by the same `strength(t)`, so
  they can't disagree. It's the same logic as the humidity line being hue
  *and* dash. Keep the second channel's range narrow: here the darkest
  hatch has to stay under the "quieter than the number and labels"
  budget, and the lightest has to stay visible on the darkest sky band.
  In wjeather, 0.25 has only been checked by eye on the partly cloudy
  bands so far.
- **A canvas is a deeper paper than what sits on it.** taste-translator
  (2026-10-16) puts the map on `white-4` and keeps cards and chrome on
  `white-0`, so cards read as sheets on a desk without a shadow (5.5 apart in
  OKLab, the same pairing as the Wjorth ledger stripe). Everything drawn
  straight on the canvas still passes: ink lines 11.81:1, `gray-6` lines and
  labels 6.32, the pink line 4.11. `white-2` was too faint to hold on a dim
  screen; `white-6` and deeper started to warm the pinks. In dark mode the
  logic runs the same way up the brown scale: the canvas stays `brown-9`
  and cards lift to `brown-8` (`brown-0` text 16.79, `brown-3` 9.37,
  `pink-3` 7.85).
- **A canvas gets a dot grid.** An infinite pan-and-zoom canvas on a plain
  ground gives no sign that it moved. taste-translator (2026-10-15) lays one
  dot per 24 world px (four 6px units) at ~25% ink, a hard-edged 1px dot
  that is quieter than the faintest edge. It scales and offsets with the
  viewport, and halves its density whenever dots would sit closer than 18
  screen px, so it never turns to noise at low zoom. It's texture as a
  channel, like wjeather's stipple. It carries position, not decoration.
  The on-demand key (below) applies here too: taste-translator's `?` copies
  wjeather's `Legend.svelte`.
- **A network graph is line work too.** taste-translator (2026-10-15) maps a
  web of rated films, books and records, and gives each edge variable its own
  channel: *hue* is preference (`--color-accent` where either end is loved,
  `--color-text` from a seed, `--gray-6`/`--brown-3` otherwise — 7.34:1 and
  10.49:1 on the ground, so even the quiet lines pass 3:1); *dash* is kind
  (solid parent→child, 6/6 dashed bridge, 1/4 dotted hand-drawn link);
  *weight* is strength (2 / 1.5 / 1px). Dash lengths and stroke width are
  divided by the canvas zoom so the line work stays the same on screen at any
  scale. No glow filter — a blur is softness, not data.
- **Node state is carried by the rule, not by fading the text.** The same
  project's cards: seed = 2px ink frame; loved = pink rule; "part of me" =
  2px pink rule on `--color-accent-subtle` (ink 10.44:1 on `pink-0`, the rule
  3.63:1); disliked = dashed rule and `--color-text-muted` text; hidden-but-
  shown = dotted rule and struck-through title. Ink before a second hue, as
  with onething's state marks. Opacity fades stay on the *lines* (a disliked
  edge at 35%), never on text someone has to read — a 45%-opacity card is
  how the previous version quietly failed AA.
- **A printed map groups places with hue, and the pale step is too pale.**
  Where color says which trip, season or set a place belongs to, give each
  group its own Wjerk hue: step `2` fills, step `6` dots, labels in ink
  with the year or name written out, so nothing rides on color alone. Step
  `0` fills (cornflower, green, goldenrod) all but vanished into the White.
  Ink on the step-2 fills runs 7.93:1 or better (green, goldenrod, orange,
  cornflower, pink). Chosen from a drawn lineup, 2026-12-09.

## Data portability: plain text as the canonical form

From Wjorth (2026-09-19), a budgeting dashboard: prefer Markdown, JSON, or
CSV as a project's durable, canonical representation of its own data over
an app-specific opaque store — because it stays reusable as needs change,
without waiting for that need to be anticipated in advance. "Create
anywhere, publish everywhere": collect and organize data once, in a form
plain enough that a different tool, a script, or a future rebuild can pick
it up without a migration.

Concretely: Wjorth's state (transactions, budgets, categorization rules)
lives in a plain `state.json` file on disk, not browser `localStorage`,
specifically because (1) it survives a browser cache clear or a switch
between browsers on the same machine, (2) it's inspectable and hand-editable
without a debugger, and (3) the project already needed local filesystem
access for its CSV inbox, so this cost nothing extra. Same instinct as
`chair-ness`'s are.na-channel-plus-`manifest.csv` pattern (this repo,
"Images: local cache, shared and gitignored") — the heavy/derived asset is
disposable, the thin structured record is the thing worth keeping.

This is a general project-shape preference, not a hard rule: a real
multi-user or concurrent-access need is a legitimate reason to reach for an
actual database instead. The default assumption for a personal, single-user
tool should still be plain text first.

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

## Capture screens: the screen is the physical thing

A page whose job is to record what's in front of you (library /scan: add a
book, walk a shelf) is composed around the camera, not a form. Camera first,
full width, in the dark panel; the controls sit around it.

- **Show the physical thing as it's captured.** Walking a shelf draws the
  shelf as scanned: one spine per book, in scan order. Don't draw what the
  database already knows (that answers "where is it", not "what's missing").
- **Quiet for agreement, loud for news.** A match is a short outlined spine
  and stamps itself; the books that need a decision (moved, new) are full
  height, ink and accent. A shelf with nothing to fix looks calm. Encode by
  height and fill as well as color, and say the same in the tally.
- **Stop only for the exception.** Auto-confirm what matches; pause the
  camera for the one thing that needs a person, then resume.
- **One load, then local.** Fetch the whole catalog once so each scan is
  answered instantly; only unknowns call out.

## Icons: one family across sites and apps

Every site and app gets a mark from one family (2026-09-11: onething, oblique
stuff, bjornpaedia, the wjerk.shop stores, wjeather). The frame is constant;
one thing varies.

**Constant**

- **A solid white, full-square background.** Never transparent — iOS fills
  transparency with black — and the white ground is what makes the set read
  as a set on a home screen or tab bar.
- **A bordered square in dark brown line work** (`--brown-8`, #191513), with
  its shadow built from stacked offset outlines rather than a blur. "Rules,
  not shadows," as the mark itself.
- **Generous white margin** around the frame, so platform crops (Android's
  circles and squircles, iOS rounding) only ever trim background.

**Varies, one per site**

- **A single pale fill** inside the square. Prefer a kit tint (steps 0–2,
  measured against the brown); a custom fill is a deliberate exception.
  OneThing's plain white is the neutral root.
- **A monogram in the site's own typeface** — the type rule again: letterforms
  vary by project, the license stays constant. Outlined OFL glyphs are fine in
  a logo.

a.wjerk.shop's etched globe breaks the frame — see NOTES.md.

taste-translator (2026-10-15) keeps the frame and takes a custom fill: a
dusty rose, `#C98F8E`, darker than any kit pink step 0–2. The brown line work
measures 6.74:1 on it. Its mark is the app's own subject, a hub of radiating
nodes, with a "TT" monogram at the center.

Wjaffle (2026-11-06) takes a kit tint: `goldenrod-1` (#FFEAAE), toast-colored
for an app named after a toasted sandwich, the brown at 15.23:1 on it. The
monogram is an italic W outlined from Newsreader (OFL) at weight 500, the app's
display face. 300 matched the page's headline but went spindly at tab size.
Next.js serves `app/icon.svg` and `app/apple-icon.png` by file name, no
`<link>` needed.

toreallyappreciatedesignyou (2026-11-09) takes `yellow-1` (#F1EEAB, the brown
at 15.16:1) and swaps the monogram for three dots, the ellipsis in its
sentence. A mark drawn from shapes skips the outlining step.

Wjould you use it? (2026-12-08, libreFontLibrary) takes `pink-1` (#F6C0D8) and
a "W?" outlined from Basteleur Bold (OFL), the face its stamps are set in.

**Export, all from one SVG**

| Where | File | Notes |
|---|---|---|
| Browser tab | `favicon.svg` | The source SVG as-is |
| iOS home screen | `apple-touch-icon.png`, 180×180 | Opaque; `<link rel="apple-touch-icon">`. iOS rounds the corners — don't pre-round. iOS keeps the icon from when a site was added; re-add it to see a new one |
| Android / installable web app | 192×192 and 512×512 PNG, in a web manifest | Keep the mark inside the center ~80% (the maskable safe zone) |
| App Store, if ever native | 1024×1024 PNG | Opaque, square, no rounding |

On macOS the PNGs render straight from the SVG with Quick Look —
`qlmanage -t -s 180 -o . icon.svg`, repeated for 192 and 512. Check the result
is fully opaque: Quick Look writes an alpha channel even when no pixel is
transparent.

## Interface icons: where to find them

For icons inside a page or app (the site's own mark is "Icons: one family",
above). A shelf to reach for, checked 2026-12-08. Nothing here has been used
in a project yet.

**A word first.** Stock icons nobody asked for are a tell ("Tells: defaults
nobody asked for"). Add one where a word won't do.

**SVG, not an icon font.** Easier to make accessible, and only the icons used
get shipped. An icon that carries meaning needs a text label or accessible
name; a decorative one gets `aria-hidden="true"`.

| Set | License | Reach for it when |
|---|---|---|
| [Lucide](https://lucide.dev/) | ISC | The default. General interface icons, grown from Feather. SvelteKit: `npm install @lucide/svelte` |
| [Phosphor](https://phosphoricons.com/) | MIT | The icons need several weights |
| [Tabler](https://tabler.io/icons) | MIT | Lucide doesn't have it; very large set |
| [Octicons](https://primer.style/octicons/) | MIT | GitHub's set, small and consistent |
| [Weather Icons](https://erikflowers.github.io/weather-icons/) | OFL | Weather symbols (wjeather). No updates since 2023 |
| [Devicon](https://devicon.dev/) | MIT | Programming and tool logos. The logos remain trademarks |

Not Remix Icon: it moved from an open license to its own in January 2026.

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
