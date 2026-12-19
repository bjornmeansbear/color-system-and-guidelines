# Notes

Where things stand: open questions first (most likely to matter next time),
changelog underneath. Update this as work happens — it's meant to be read
before starting a session, not just written to at the end of one.

## Open questions / next steps

- **Variable books need a paper proof** (2026-12-11). The axis ranges in
  Bjook's `variable` template were chosen on screen. Look for pages where thin
  strokes drop out (low YOPQ, high opsz) or heavy wide pages clog. Also open:
  whether the axis values stay at the foot.

- **/rules/full still looks terrible** (Kristian, 2026-11-30, "for a future
  day"). It's all of RULES.md rendered raw: about 24,000 words on one page,
  written for an agent (ASK ME, skill names, dated decision notes), with a
  sidebar of about 50 ungrouped section titles. The short guide at /rules
  now carries the public story, so this page can be a reference: group the
  sections by topic (color, type, layout, presentations, print, tools),
  collapse or hide the agent-only material, and give it a real reading
  layout.
- **onething: an open demo, and a private one?** (Kristian, 2026-11-30, "for
  a future me"). A public onething with example tasks, showing the system at
  work, alongside the real one that reads his Notion tasks, which stays behind
  Cloudflare Access. Would let it join Wjavelength's "In use" footer.
- **Prose books: type questions to answer** (2026-11-28). `type-questions.md`
  lists the 24 decisions a `kind = "prose"` book needs that RULES.md doesn't
  settle yet (trim, margins, measure, house text face, x-height matching,
  justification, paragraph indent, headings, numerals, notes, running heads),
  each with a guess. Three faster routes are listed there too: react to a
  specimen, name books whose pages you like, or mark up a proof. The first
  prose specimen showed one real problem: at the same 10pt, EB Garamond and
  Crimson Pro set much smaller than Gentium or Work Sans (shorter x-height),
  so "10pt" isn't one size across the roster. Fraunces is on the roster but
  not in `libreFontLibrary/Families` yet, so the specimen couldn't set it.

- **A source to read against the rules: Paterson & Tinker, *How to Make
  Type Readable* (1940)**, https://archive.org/details/HowToMakeTypeReadable
  (2026-11-27). Early measured experiments on legibility: type size, line
  length, leading, bold, italic, all caps, ink and paper color. Read it
  against "Typography: baseline grid" (sizes and leading), the 36rem measure,
  the stamp's uppercase Basteleur, and "Contrast" (their color pairs
  predate WCAG). Where the evidence and a rule disagree, note it here; where
  it backs a rule, cite it in RULES.md. A user upload on archive.org, so
  link it for reading, not as a free-to-share copy.

- **And Armin Hofmann, *Graphic Design Manual: Principles and Practice*
  (1965)**, https://archive.org/details/hofmann_201807 (2026-11-27). The
  Basel school's foundations course as a book: the point, the line, the
  contrast of the two, letters, and exercises that build composition from
  a few elements. Read it against "Ethos: do more with less" and
  "Structure: rules, not chrome" (the same restraint, taught as method), and
  for teaching foundations. Also a user upload, and Hofmann is in copyright:
  link for reading only.

- **From *A Library*** (2026-11-26):
  - **The antilibrary: mark the unread.** Kristian: "there's then a REASON
    for some other layer of information that's universal to books and
    bookness" (unlike the commons highlight). Open: is the Read? box (78 of
    439 ticked) kept up, should read status be public (site and
    library.json), and how to draw it.
  - **The highlight tell in his words.** "We'll have to come back to that,
    I'm not sure how to explain it yet." Ask again after the next project
    where a highlight comes up. A first half-answer (2026-11-27): the
    essay's books in green were "a good reason to mark something", where
    the commons tag wasn't. The difference may be that the mark points at
    something else in the piece itself.
  - **Green spines next to black lines.** Settled the same day: overprint.
    The green is a block under the spine; the outline and title stay in
    black over it, so registration hardly matters. Still worth a look on
    the first proof: how dark black reads over the green.
  - **"Make it from what's true"** (Signatures) is a draft of habits he
    called general; needs his words.

- **Someday, with lots of time: restructure** (2026-11-24). Split NOTES.md
  (changelog out to its own file, open questions stay) and RULES.md (about
  10 topic files in `rules/`, headings kept word for word, RULES.md kept as
  an index so old "RULES.md, section X" pointers still work). Watch: the
  site's `/rules` page imports RULES.md directly
  (`site/src/routes/rules/+page.server.ts`); about 25 files in 11 other
  projects point at RULES.md sections; `scripts/package-skill.sh` copies
  both files.

- **From the tells review** (2026-11-24):
  - **Type scale.** "I'm not totally into the idea that everything has a
    single perfect type scale." The baseline grid is now a starting place;
    what does changing it per project look like in practice?
  - **The roster's jobs.** Fifteen picks are in "Typography: the
    roster" (2026-11-24). The job column is Claude's guess: confirm or
    correct it, name Sligoil's and Anthony's jobs, and say how the four
    text serifs (Gentium, EB Garamond, Crimson Pro, Newsreader) divide
    the work. EB Garamond is now in libreFontLibrary; Garamond No. 8 and
    URW Garamond were removed (2026-11-24).
  - **A Wjerk offshoot of Tailwind.** Grow the Tailwind v4 recipe into a
    reusable preset rather than restating it per project.
  - **taste-translator without the blur.** Its look could be refined so
    it doesn't need blur.
  - **Viewer settings, tested.** Accessibility doesn't need dark mode; it
    needs the viewer's own settings honored (see "Viewer settings"). Build
    checks for them into the tools: light/dark, increased contrast, forced
    colors, reduced motion, 200% text.

- **Image-led HTML decks vs. the scrim** (2026-11-17). The chair-ness deck
  features images (no scrim, multiply into paper, a shared floor line, museum
  labels). See RULES.md "Presentations: featuring images in HTML decks". Open:
  should the di200 beat slides move to the opaque-card approach, or is the
  scrim right for a teaching deck where the image is only mood? And does
  multiply work on a dark ground? It doesn't, because multiply darkens, so a
  dark deck would need `screen` and objects shot on black, or a paper panel.

- **One book tool, several kinds of book** (decided 2026-11-13). Poems and
  essays are different types of book, and the poetry book is the simplest
  one. `~/Code/lectureScripts/book/` already sets essays (chapter `.md`
  files → pandoc → WeasyPrint, 6 × 9in, grouped footnotes) and built the
  nine-essay `booklet-new-design-commons`. The destination named 2026-11-10
  is a design essay collection, working title "The bits that make up a
  design philosophy", from lectureScripts and Bjornpaedia. Done 2026-11-17:
  the second kind arrived as a newspaper (`kind = "paper"`), so Bjook moved
  to `~/Code/bjook` with its history and split into `book.py` (the
  machinery), `poems.py`, `paper.py` and a small `bjook.py` for the
  commands; it copies `kit.css`. Still to come: `kind = "prose"`, reading
  Markdown chapters through pandoc (paper already does) and borrowing the
  essay pipeline's footnote grouping. The essay pipeline stays until Bjook
  has rebuilt `booklet-new-design-commons` to match. Prose needs what poems
  never did: text flowing across pages (hyphenation, widows and orphans),
  footnotes, images with captions. The website keeps one shape for every
  kind: the book's front page is its contents, and each poem or chapter is
  a page of its own with previous and next at the foot; only the inside of
  that page differs (a chapter is long, with headings and notes). The first
  prose test is a single essay.

- **The Chair-ness paper: what the first proof has to answer** (2026-11-17).
  Built in Bjook (`~/Code/chair-ness/paper`), 8-page tabloid, black and white
  for the first edition. Open: how dark the black-and-white photos print on
  newsprint (the CMYK conversion uses macOS's Generic CMYK profile; ask
  printnewspaper.com whether they have a profile or an ink limit for their
  press, since their site only says coverage is "limited"); whether the
  CMY-heavy gray from that profile prints neutral or takes a cast; whether
  to go to color after the proof, which needs the kit's pink and browns as
  CMYK values checked on newsprint; the typefaces (Newsreader and Libre
  Franklin are placeholders, as Gentium was for the poems). A €31 single
  copy is the proof.

- **Should the shared player and channel-show merge?** `tools/slideshow/`
  bakes a snapshot (local files, offline, font rotation); `~/Code/wjall`
  reads the channel live in the browser. The projector-with-no-wifi case is
  what keeps the baked build alive. Open: give channel-show a "save a frozen
  copy" export and retire the Python build, or keep both.

- **Projects off the system** (from DASHBOARD-SPEC.md, re-audited
  2026-10-26; the fixes belong in those repos, not here):
  - **oblique's focus ring is invisible: fix it.** `:focus-visible` and link
    underlines use `--color-accent` (legacy `@ookb-pink`, `rgb(236,64,121)`)
    on its own ground (`@ookb-gray`, `rgb(132,132,120)`): 1.00:1, the same
    luminance. Fails WCAG 1.4.11. Untouched since 2026-07-17.
  - **oblique's other differences are deliberate.** The `@ookb-gray` ground
    (text 4.80:1), breakpoints at 30/50/70rem instead of 40/55, a 3px focus
    ring, and `--color-accent-hover` used as a *fill* behind white text
    (the kit uses it as a darker text color). Leave them unless a rebuild
    comes up, but don't copy them.
  - **onething predates the type scale.** px throughout, no `--text-*`
    tokens. Follow `kit.css`, not onething.
  - **chair-ness's slideshows hard-code the dark palette** as literals
    (`rgb(8,5,4)` and the rest). They come from the `tools/slideshow`
    templates; now that `kit.css` ships dark, those templates could use the
    tokens instead.
- **Kit class names collide with project classes.** `kit.css` styles bare
  `.tag` (a pill with an accent border) and `.btn` globally. Wjord's Pages site
  (2026-11-03) already had its own `.tag` (a Story Editor gutter label) and
  `.btn`; linking the kit turned the labels into pills until the page renamed
  its class to `.ps`. Any older page that adopts the kit can hit the same
  thing. Open: prefix the kit's component classes (`.k-tag`, `.k-btn`), or
  accept it and say "check for `.tag`/`.btn`/`.panel`/`.divider` clashes" in
  the adoption steps?
- **A generated palette page.** The 2016 `color-documentation` experiment
  (after Jxnblk's "Color palette documentation for living style guides")
  parsed a stylesheet and rendered every swatch plus every passing pair.
  `showcase.html` is hand-written instead, and `contrast.py find` only
  prints. A page built from `kit.css` would never fall out of date. Not
  urgent; showcase links kit.css live, so its swatches can't drift.

- **Emoji carry their own palette.** taste-translator (2026-10-15) marks
  ratings (❤️ 👍 🙂 😐 👎 🚫) and domains (🎬 🎵 📖 …) with emoji, which bring
  red, yellow and blue that sit outside the kit and can't be contrast-
  checked as tokens. Left in place for now — they're content the app's
  meaning leans on. **Decided 2026-10-15:** a custom ink glyph set, to be
  drawn by hand later (line-drawn, matching the canvas line work). Until
  then the emoji stay, all in one table (`DOMAINS` and `RATINGS` in
  taste-translator's `src/lib/types.ts`), so the swap is one place.
- **No bright green in the kit — data-ink case.** Raised while building
  Wjorth (2026-09-19), a budgeting dashboard needing a clear "good"
  green distinct from the muted `--color-success` (`green-6`, which the
  kit's own tint notes already flag as "reading brown"). Picked `green-5`
  for chart/data-ink use specifically ("the most visibly green step that
  still holds 3:1 as a line," per RULES.md "Data on screen"), reserving
  `green-6`/`green-3` for status flags. Not yet visually validated against
  a real built screen in either light or dark mode — do that before
  treating this as settled, and fold the result back into RULES.md's "Data
  on screen" section either way.
- **Older projects worth a look, same visual vernacular.** Noted in passing
  while working on Wjorth (2026-09-19): `bjornpaedia`, `oblique`, `onething`,
  and `a.wjerk.shop` (the main portfolio site) are all in the same lineage
  as this kit but predate or sit outside it. Not researched as part of that
  work — just a pointer that they're worth revisiting sometime, e.g. for
  older kit.css drift the way `di200-fieldnotes` and `wjeather` were audited
  2026-09-16.
- **Revisit the palette: a wider set, and the original one written down.**
  Raised 2026-09-11 after wjeather ran short of distinct pale tints (see the
  next two items). Two parts: (1) articulate the palette actually used in
  past work, before the kit; (2) widen the options — more distinct hues at
  the pale steps, a true violet, a clearer green — each measured against the
  tint budget in RULES.md before it ships.

  Part (1) done 2026-09-11: the Wjerk palette, read from its Figma styles, is
  in RULES.md "Color: the original Wjerk palette". It points at what to add
  first — **true blues** (Cornflower, Dark Cornflower, Navy; the kit had none)
  and **Golden Rod**. Both added 2026-09-11 as the `cornflower` and
  `goldenrod` scales in `kit.css`.

  The pink question is settled (2026-09-11): the softer original replaced the
  hot one — the scale rebuilt at its chroma, one family, `pink-5` still AA
  for small text. Still open: whether onething, a.wjerk.shop, oblique,
  bjornpaedia or the `palette-*.html` drafts used anything outside the Wjerk
  set.
- **The kit's purples read pink.** Found in wjeather (2026-09-10): `purple-1`
  as a snow band read as the accent, and `purple-0`–`2` as a night sky all read
  rose on screen. Dark `purple-9` reads as a true night purple. Either treat
  purple as a pink-family tint kept away from the accent, or add a cooler
  violet to the scale. RULES.md "Color: tints behind text".
  Intent, stated 2026-09-11: Wjerk Purple was a muted, muddled gray-purple —
  never bright — and meant to lean *blue* of mauve, not pink. The kit drifted
  the wrong way: `purple` sits at OKLCH hue ~336°, pinker than the original's
  329°. **Done 2026-09-11:** the scale moved to hue 315° at the same
  lightness and chroma — the balance point between pink and the new
  `cornflower` (step 2: 5.7 from `pink-1`, 5.1 from `cornflower-2`); 300–310°
  crowded cornflower. No project reads `kit.css` live — onething, fridgechef
  and the lecture decks keep their own pasted copies — so nothing changed
  under them until re-copied. Re-copied 2026-09-11: onething and fridgechef
  in full, the lecture decks purple-only; wjeather's copy is synced.
- **No bright green in the kit.** Every green step is olive; wjeather's
  humidity line settled for `green-5`. Fine for now — decide whether a
  data-viz green earns a token.
- **Icon family: a.wjerk.shop is the outlier.** Its etched globe has no frame
  or stepped shadow. Parent mark of the wjerk.shop family on purpose, or bring
  it in? Also: wjeather's peach fill (#FFCCA0) isn't a kit tint (nearest
  `orange-1`, pinker) — check whether the other icons' fills are. RULES.md
  "Icons".
- **Deck color and kit color have never been reconciled.** `kit.css` says
  pink accent on a warm yellowish-gray ground with dark brown line work. The
  AY26 lecture decks are black, white and grayscale, with per-lecture semantic
  accents (green marks "preferable" on the futures cone) and no pink anywhere.
  RULES.md "Presentations: imagery" documents the deck side and the Color
  sections document the kit side, and neither references the other. Raised
  2026-09-02: this is an accident of the two being written separately, not a
  decision. Worth deciding whether projection is its own context with its own
  palette, or whether the decks should carry the pink.
  Found 2026-09-11: the AD1 deck ("Design For the Future Today!", AY26 Figma
  file) uses the Wjerk ("OOKB Palette") library styles — White, Yellow, Green, Dark Green, Black,
  Light Green Gray. So at least one deck carries the original palette, not
  grayscale; the reconciliation may be the Wjerk palette rather than `kit.css`.
- **No template file yet for the "talk deck" genre** (RULES.md "Slide
  decks: talks vs. teaching support") — unlike the ambient player, this
  one isn't a single reusable HTML file, since the decks themselves live
  in Keynote/Figma/PDF, not a web page. Worth deciding whether a
  lightweight web-based starting point (a static full-bleed-slide HTML
  template, canvas-agnostic like `slideshow-template.html`) is worth
  building, or whether this genre just stays documented-pattern-only
  since the actual authoring happens in another tool.
- **Teaching-support decks aren't specced, only named as the other
  genre.** RULES.md now says they "stay plain and functional on purpose"
  but doesn't document what plain/functional actually means in practice
  (layout, type, screenshot treatment) the way the talk-deck genre now
  is — would need its own pass through `WorkingTeachingLecture.pdf`-style
  references if that's ever worth codifying.
- **Find/build a libre Friz Quadrata alternative.** Friz Quadrata is a
  longtime personal pick but proprietary, so it's deliberately excluded
  from the shared typeface roster (RULES.md "Typography: the roster").
  Worth hunting for an existing OFL-licensed lookalike before considering
  a from-scratch libre remake.
- **Typeface roster is a dated snapshot.** The list in RULES.md
  ("Typography: the roster" — League Gothic, Avara, Gentium, Cormorant
  Garamond, Libre Franklin, Libre Clarendon, League Mono, Space Mono,
  Space Grotesk, Work Sans) was last revisited ~2018 per Kristian; treat
  it as a starting shortlist, not a closed list — revise as current
  preferences get confirmed.
- **"The four freedoms; but for signs on substrates?"** — half-formed
  idea from `Personal tropes.txt`: applying FSF-style software-freedom
  thinking (run/study/share/modify) to physical signage/materials rather
  than fonts or code. Not a rule yet — needs to be worked out into an
  actual position before it belongs in RULES.md.
- **`.tilt` utility just added, unused so far.** kit.css now has a
  rotation utility (`--tilt`, default 9deg) for the "type rotated 7–12deg
  as an accent" trope (RULES.md "Typography: rotation as an accent") —
  no project uses it yet; worth trying on a real element to see if the
  default angle/approach holds up.
- **Two deck forms, and only one is measured.** The short ceremonial talk
  (5–10 minutes, 5–7 slides, one aphorism and one image each) is now well
  evidenced — "On Mending," "On Making Stuff," "Loose Threads," all 2026, all
  two to eight words a slide. The long lecture deck is not. `di200-wk1` is 67
  slides at a median of ~58 words and is clearly too dense, but a lecture
  legitimately carries definitions, comparisons, citations and a timeline that
  a seven-slide address does not. Kristian has said longer lecture decks are
  coming; do not set that ceiling until one he stands behind exists. The
  form-independent rules (never shrink type to fit; the slide is not the
  script; one axis of visual coherence) apply to both.
- **Slide word ceiling is provisional.** RULES.md "Presentations:
  density, and the shrink tell" records the measured facts (median ~58
  words/slide in `di200-wk1`; the strong lines break clean at ~13 words)
  and proposes ~25 words, or ~40 for a bulleted comparison. Not confirmed
  by Kristian yet. A number is falsifiable where a shape rule ("one idea,
  one screen") is not, which is the argument for keeping it numeric —
  but the number itself should be checked against the deck archive below
  before it hardens.
- **The layout archetype set is undecided.** RULES.md "Presentations: a
  closed set of layouts" asserts there should be a small closed set with
  stated triggers, but not which archetypes are in it — one deck is too
  thin a sample. `di200-wk1` runs five modes (`.rows`, `.cols`, `ul`,
  `.lead`, `blockquote.big`) with no rule for choosing. Decide against
  the deck archive.
  Evidence since: the DI200 wk4/wk5 decks settled on seven (`.title-slide`,
  `.opener`, bare statement, `ul`, `.cols`, `.card`, `.fieldnote`), and the
  systems-thinking deck (2026-11-02) needed two more — `.blueprint` (service
  blueprint lanes with an accented dashed line of visibility, built one lane
  per slide) and `.margin` (an object box shrinking across a three-frame
  build). Open: are those archetypes, or one-lecture diagrams?
  Strongest evidence so far (2026-12-01): "What Is Sustainable Graphic
  Design" (2021, 157 slides, are.na `what-is-sustainable-graphic-design-2021`),
  which Kristian calls maybe his peak deck. It runs on about eight recurring
  moves, listed in the 2026-12-01 changelog. Its lesson is that the layouts
  vary freely while two things stay fixed: the section divider and the ground
  palette.
  The AY26–AY27 Figma decks (2026-12-01 changelog) agree: the fixed parts are
  a section's ground image and its credit slot, the opener and the closer.
  The variety comes from one build, the tilted-card pile, more than from
  layouts. So the "closed set" may be better as a short list of fixed parts
  (opener, section ground, card pile, giant word, closer) than as a list of
  templates. Everything outside those parts stays open. He confirmed
  (2026-12-01) that chair-ness's persistent header and footer and the
  sliced painting strips were moves made for those talks' ideas, and he
  wants new moves invented when a lecture's content calls for one. So the
  fixed parts are a floor, not a ceiling. A new move is judged by whether
  it carries that talk's argument, and one that proves itself goes into
  the talk-deck as an option, not into every deck.
- **Deck archive pending.** Kristian is selecting ~8 favorite decks
  (Figma exports and old PDFs) as evidence for the Presentations rules —
  PDFs, one per deck, year in the filename, with a note on which he'd
  actually defend. To extract: layout archetypes and how many recur,
  words per slide over time, image treatment, type-size clustering, and
  whether the aphoristic register is consistent or grown into. Until
  this lands, every Presentations rule rests on a single deck. First one
  in (2026-12-01): the 2021 sustainable graphic design lecture, as
  one-image-per-slide on are.na.
- **Do museum picks get pushed back to are.na?** The sourcing cascade
  searches are.na first, then museum APIs. If a museum pick is written
  back into an are.na channel, step 1 compounds — every choice makes the
  next search better, which is the whole argument for a single library.
  If it only lands in a local manifest, the fifth deck re-searches the
  Met from scratch. Leaning yes (push); the cost is channel sprawl, which
  is a naming problem rather than a real one.
- **Writing picks back to are.na is the last unbuilt piece.** Auth is now
  sorted (2026-08-27): a read+write `ARENA_ACCESS_TOKEN` lives in this repo's
  gitignored `.env`, and the `commons` tool reads it there first, then
  `chair-ness`, then `sentence-a-day`, skipping commented lines. The are.na
  API spec is `~/Code/sentence-a-day/openapi` — YAML, v3.0.0, 41 paths. What
  remains is `POST /v3/blocks` plus `POST /v3/connections` so a museum pick
  gets saved into a channel; until that exists, step 1 of the cascade never
  gets smarter from museum picks. Decide the channel-naming question first
  (see the push-back-to-are.na entry above).
- **`lectureScripts` git bloat is SVG, not images.** Its 115MB `.git` is
  524MB of `SampleSlides/CC-SSS-*.svg` in history (~3.4MB each), not
  photography. Worth knowing before anyone "fixes" image storage there —
  the images were never the problem.
- **`.panel-header`'s font-size (`1.25rem`) doesn't land on a type-scale
  rung** — it sits between `--text-md` (1.125rem) and `--text-lg`
  (1.375rem). Left alone rather than silently resized (see RULES.md
  "Typography: baseline grid, not a ratio scale"); needs a deliberate call
  on which rung it should snap to, or whether it's a legitimate
  off-grid exception.
- **Root-font-size "change everything together" technique isn't
  demonstrated anywhere yet.** RULES.md documents that the whole rem-based
  type scale can be nudged by changing the root font-size (e.g. a bump at
  the `55rem` breakpoint), but no project or example does this yet — worth
  trying once a real project needs it, to see if the technique actually
  holds up.
- **Image sourcing links still TK** — RULES.md "Images" section flags this
  as an open gap (flickr commons, unsplash, are.na channels — links
  pending).
- **Motion** — intentionally out of scope per RULES.md; revisit only if a
  specific project idea calls for it, not as a system default. First one
  built: wjeather's wind drift (2026-09-11) — ~4 s on open, then still;
  skipped under `prefers-reduced-motion`. See RULES.md "Motion".

## Changelog

### 2026-12-19 (the teaching record becomes a table)

- teaching.kristianbjornard.com moved from lists grouped by type to one
  table. See RULES.md "Layout: a record as one table".
- Its talk pages became essays with slides alongside. See RULES.md "Layout:
  a talk as an essay with slides".

### 2026-12-17 (library gets favicons, then a capture screen)

- **Capture screens**: the library's /scan is camera-first, and Walk a shelf
  draws the shelf as scanned, quiet for matches and loud for moved or new
  books. See RULES.md "Capture screens". Open: whether a wide-screen version
  needs a different composition (it's a phone tool, so unanswered).

- **A favicon rule**: one mark per surface, a letter in the shared frame,
  light ground inside the icon. See RULES.md "Images" > "Favicons".

### 2026-12-11 (Bjook sets a different font on every page)

- **A `variable` kind**: plain text in Amstelvar, every page its own instance.
  See RULES.md "Bjook" > "Variable books".

### 2026-12-10 (Bjook makes photo books)

- **Bjook should make any kind of book or publication.** A photo book had
  been laid out with its own script; it became Bjook's `photos` kind instead.
  See RULES.md "Bjook".
- **No border around photos** in a book, replacing the 1.5pt ink rule of the
  2026-12-09 field-guide pages. Maps keep their rules. Not yet seen on paper.

### 2026-12-10 (photo book: back matter tab, bare cover)

- **Photos hang from one top margin** rather than centering on the page. He
  means to firm up the grid in a more modernist way; caption type is still
  open.
- **Back matter gets a gray tab.** The pages that aren't a year take one more
  step down the fore edge in gray-3 (ink on it passes AAA), his ask for a
  mid gray in tone with the year fills.
- **The cover map is bare:** filled states only, no dots, no words. Names,
  dots and page numbers stay on the contents spread inside.

### 2026-12-09 (a photo book starter)

- **Field-guide pages** picked over full bleed and a wandering-path layout for
  an 8.5 x 11 photo book: one photo a page on cream, a 1.5pt ink rule tight
  around it, name, place and date under it.
- **Year tabs** on the fore edge in each group's step-2 fill, stepping down by
  year (ink on all five passes). Added in the draft; not yet reviewed or seen
  on paper.
- **Plain pages are paper, not cream.** The first draft printed the cream
  ground on every plain page and the map; he asked for white. Same call as
  newsprint and the poem book: in print the paper is the ground.
- **One typeface per writer.** In a book written by four people, each gets a
  face for their pieces and byline: Work Sans, EB Garamond, Instrument Sans,
  Instrument Serif. Everything that isn't someone's writing stays Work Sans.
  Faces are credited on a last page inside. Not yet seen on paper.
- **The map wraps the cover** of the stapled book: back and front are one
  sheet, so one drawing crosses both. He adds his own title and mark. Not yet seen on paper.
- **A locator band on each chapter opener**, which he liked: the same map
  zoomed to that year's states, full bleed between two ink rules, on the
  year's color.
- **The map is the contents.** Inside, each place on the map carries its page
  number, and pages carry small numbers in the outside foot corner. The same
  map on the cover has none. (Cover since made bare, 2026-12-10.)
- **Check a font file has the weights it claims.** The map's Work Sans woff2
  was a static Medium, so every weight rendered as Medium until swapped for
  the variable file.

### 2026-12-09 (a printed map spread)

- **Hue per group on maps.** Step-2 fills and step-6 dots, picked over pale
  step-0 fills, dots alone and a single pink. See RULES.md "Data on screen".
  Not yet seen on paper.

### 2026-12-08 (libreFontLibrary)

- **A shelf for interface icons.** New RULES.md section "Interface icons:
  where to find them": Lucide as the default, five others by need, SVG over
  icon fonts. None used in a project yet, so the default is untested.
- **Wjould you use it?** The review screen is named, with a family mark ("W?"
  on pink-1) and the footer order. The pink fill is a first pick.
- **The stamp pair, again.** libreFontLibrary's local review screen reuses the
  yes/no stamps (cream on navy 9.55:1, cream on red-7 12.63:1) in Basteleur,
  with a straight card on a tilted goldenrod pile, so the specimen being
  judged stays level. The card keeps its own paper in dark mode. The red NO
  is a first pick, not yet confirmed.

### 2026-12-08 (later)

- **Frame and panel enter the kit.** `.frame`, `.panel` and `.measure` in
  `kit.css`, after kristian.bjornard.com shipped them (Blackout-Neon frame,
  Butter-Jam panel, Fraunces + Libre Franklin, 18/30). Measure moves from
  `65ch` to `31em`: counted, `65ch` ran ~93 characters in Libre Franklin.

### 2026-12-08

- **Linter asks all answered** (Bjorn, 2026-12-08). The browser's own
  focus ring counts; hiding it with no replacement fails (RULES.md
  "Contrast", focus). With the 5:1 floor and `tel:`, that closes the three.
- **Phone numbers are `tel:` links**, a rule now (Bjorn, 2026-12-08). New
  RULES.md section "Phone numbers: tap to call"; `lint.py` fails it instead
  of warning.
- **The 5:1 floor covers all text**, not only picked sets (Bjorn,
  2026-12-08). The kit's link pink moves from `pink-5` (4.78:1) to
  `pink-6` (7.33:1), hover to `pink-7`; `pink-5` stays for fills.
  `contrast.py` now fails pairs under 5:1; `pair` prints a floor line.
  RULES.md "Contrast" and "Accent color".
- **`scripts/lint.py`: the rules, checked on the rendered page.** One
  command, a URL, a folder or a file. Headless Chromium at phone, desktop
  and dark; checks live in `scripts/lint.js` (also pastes into a browser
  console). Ruled checks fail the run; candidate Rooms and Dates checks
  only warn, and only on pages with a picked set on `<html>`. Validated on
  Kinderplatz: all six section colors match the hand numbers (1.76, 2.67,
  2.84, 3.32, 3.87, 4.44:1), plus `lang`, alt, skip link, `aria-current`,
  `tel:`. It also found the photo tiles' labels (1.97 to 3.32:1) and 21px
  nav links on a phone. Eye-only rules went to CHECKLIST.md, Before
  shipping.
- **Picked sets get their own muted tier.** The kit's default muted
  (`gray-6`) leaked onto dark sets in a test on kristian.bjornard.com (2.61:1
  on Blackout-Neon); that site's `kit.css` copy predates the picked sets.
  `pick.py` now writes a per-set `--color-text-muted`: the quietest step in
  the text's scale that clears 5:1, or the text itself when the text is under
  7:1. `contrast.py` audits it. RULES.md "Picked sets: a muted tier per set".
  From the Robin Sloan study.
- **Kiln-Spark deepened.** Ground `--wjerk-red` to `red-6`: text 4.82 to
  7.86:1, accent 4.79 to 7.82:1, and it gains a muted tier (`white-9`,
  5.56:1).
- **Picked sets clear 5:1, every role.** `PICK_FLOOR` in `contrast.py`;
  `pick.py` refuses less. Lifted: Notepad-Eraser accent to `pink-6`,
  Parade-Confetti ground to `pink-6`, Seance-Ink text to `purple-gray-9`.
- **Rooms, frame and panel, dates and places (candidates).** New RULES.md
  sections from the Robin Sloan study: "Rooms: one shell, many rooms"
  (nested frame and panel sets, one loud face and one quiet face, 65ch
  measure, hyphenation on body text only) and "Dates and places"
  (five-digit years in text, ISO in `datetime`; a place on journals,
  essays and the colophon; the ` · ` separator). Each rule says how to
  check it. Body text in a room is 18/30 and panel corners are square
  (both decided). Open, marked ASK ME: which frame. Untested: how screen
  readers read `02026`.

### 2026-12-07
- **Filter chips (candidate, not yet on a live site).** A wrapping row,
  `.filters .filter`, kept apart from `.tag`: 0.375rem gap, 2.75rem min
  height, 0.875rem side padding, 1px text-color border, full pill, 14px.
  Selected (`aria-pressed` / `aria-current`) swaps text and ground, so the
  ratio holds; hover underlines; focus is the usual accent outline. One
  color, no rainbow. Seen in a 360px preview of Bjørnpaedia's essays, where
  five chips took two rows. Idea from harmonylabs.org/work.

### 2026-12-03
- **Redline and category tags, first use (a local document reader).** Redline:
  added text underlined on `green-1`, removed text struck through on `red-0`,
  `--wjerk-black` on both, in light and dark (own paper and ink), so line
  style carries the meaning and color only reinforces. Category tags: written
  labels with a 1px `--wjerk-black` rule on `cornflower-2`, `orange-2`,
  `goldenrod-1`; untagged states on `white-0`. All pairs pass AAA. A
  five-minute version; not yet promoted to a rule.

### 2026-12-03
- **Bjook essays can collect files that were never chapters.** Tested on
  `lectureScripts/books/encyclopedia`: 25 lecture scripts and workshop
  pages, read in place from their own folders, 8.5×11, 186 pages, 7
  Brockmann / 18 Manutius. A title falls back to the file's top `#`
  heading; `order.txt` takes paths with spaces and `part: Name` lines;
  same-named files (`compiled-from-tiddlers.md`) no longer collide. The
  apparatus margin is now added to `[page] outside` instead of being an
  absolute width tuned for 6×9 (RULES.md, Essays). Fixes found on the
  way: a note cited twice is two notes in pandoc's output, so the per-chapter
  count now counts references; labels with dots (`[^BIG.DK]`) are scoped.
  Also: chapter kickers no longer take the paragraph indent, note numbers
  don't open the leading, and the Notes pages get their own running head.
  Open: the Introduction of A New Design Commons prints as "Chapter 1".
- **Wjerk Design Systems, a field guide to this repo as a Bjook essays
  book** (`~/Code/wjerk-design-systems`, not yet in git). Thirteen
  chapters distilled from RULES.md, each with drawn examples: swatches,
  measured pairs, type specimens named in themselves, the stamp, the pile,
  ink-ruled controls, the error summary. Every ratio printed in it was
  measured with `contrast.py`. First edition 2026-12-03, from commit
  2bbaada; 44 pages, 9 Brockmann / 4 Manutius chapters. Correction found
  on the way: `gray-5` on the White is 4.40:1 today; the 4.35:1 quoted
  for the muted token is `#757575`, or gray-5 on an older ground.
- **Bjook essays: editions dated by their source, and three fixes.**
  RULES.md "Essays": `[essays] source`/`date`, `{date}`/`{commit}`, the
  dated PDF name; metrics now ignore markup. Fixed in `~/Code/bjook`
  (uncommitted): `space_dashes` no longer touches `<code>`/`<pre>` (it
  turned `--color-accent` into an en dash in every kind); footnote
  grouping matches pandoc 3's `<section id="footnotes">` (it had silently
  done nothing, so no Notes heading or per-chapter groups); pandoc's ↩
  back-links are hidden in print.
- **Two candidate rules from the Bjornpaedia work, not shipped.**
  RULES.md "Layout: stacked sheets" (from post.design: broad to specific,
  three sheets at most, an edge left showing, static first) and "Notes:
  marked by kind" (quote, object, person and term, each with its own tint,
  never by color alone). Drafted 2026-12-02 in a handoff. Huge heads stay
  ASK ME. Dark-mode contrast for the kind tints is not measured yet. The
  brief, the reference and the static-or-live decision went to wjerk-notes.

### 2026-12-02
- **Accessibility beyond contrast, from Anna E. Cook's Config 2021 talk**
  ("Auditing design systems for accessibility", Figma community file).
  The system's contrast work was already well ahead of the talk. What it
  added was everything else. New RULES.md sections:
  - "States and errors: never by color alone." Measured while writing it:
    `--color-danger` against `--color-accent` is 1.13:1 in dark mode
    (`red-3` / `pink-3`) and 1.64:1 in light (`red-6` / `pink-5`), so
    error red and link pink differ by hue only. Adds the status-icon
    labelling rule and a two-layer form error pattern (summary at the
    top, message under each field).
  - Disabled states, decided by Kristian: don't disable, explain.
    Buttons stay live and say what's missing. A control that truly can't
    act keeps full contrast, a dashed border and a reason in text.
  - "Auditing: one card per finding" (component, criterion, measured,
    impact, fix), plus Cook's list of what to check besides contrast.
  - CHECKLIST.md "Before shipping" gets three matching boxes.
- **Not yet checked:** whether existing projects (di200-fieldnotes'
  forms, a.wjerk.shop search, onething) disable buttons or show any
  state by color alone. Audit them in the new card format when next in
  those repos.

### 2026-12-01
- **Three of the Figma findings, confirmed by him.**
  - The tilted-card pile is "a real trope": it's also in oblique, onething,
    and the Wjavelength vote page. RULES.md "The tilted card on its pile"
    now names the decks as its oldest source. "Rotation as an accent" now
    says how a slide pile differs: it only grows, and nothing straightens.
  - Painted section grounds: yes, as whole-slide images with enough veil to
    set type on top. Added `.painted` and a per-ground `--veil` to
    `talk-deck/`, using worst-case AA math (RULES.md "featuring images", the
    exception). The test slide is Homer's *The Herring Net*, 1885 (AIC,
    public domain). On a paper ground at 52% it reads well.
  - Reuse is a principle: "reduce, reuse, recycle… reuse slides, bitmap
    images, etc." New RULES.md section "Presentations: reuse before
    making".
  - Section numbering in frame names is only for keeping the file
    organized, not a design move.
- **The moves, first used in a real deck: the Kean Type II talk**
  (`lectureScripts/lecture-professional-practice/020261202-Kean-Wjerk/
  kean-deck.html`, outline-driven). There they are three outline keys:
  - `pile: name` stacks images as tilted cards that stay: art-school
    photos, paintings, band work, *HR Insights* spreads, PPP, teaching.
  - `paint:` puts the Light-Space Modulator under the opener and the
    closer, on paper at a 52% veil.
  - `giant:` sets one word (PROTOTYPING, PATTERNS).

  The giant word's size is measured, not guessed: center it on the slide
  (`left/top: 50%; translate: -50% -50%`), because a grid-centered word
  that overflows sticks out on the right only. Size it by letter count.
  League Gothic caps run about 0.33em a letter, so `330 / n` units of the
  16:9 width runs about 110%, losing half a letter at each edge. 380/n
  lost whole letters; 274/n stayed inside the frame. Rotate it −8deg
  (the accent tilt).
- **Open: painted slides and `data-over`.** `.slide.is-current[data-over]`
  replaces the background, so a painted slide that lands over another loses
  its painting. Decide on a real deck whether a painted section uses
  `data-over` at all.
- **Deck archive, first entry: "What Is Sustainable Graphic Design" (2021).**
  157 slides, as given 2021-04-14. Slides 1–127 are the talk ("THE END?").
  128–157 are spare assets and alternate slides. Read from contact sheets.
  The recurring moves, most-used first:
  1. **Statement or quote on a colored ground**, with a duotone image ghosted
     behind it (about 25). The grounds are sage, olive, slate, mauve and
     terracotta, and the type is yellow-green or ink. The attribution is a
     small-caps line under an em dash.
  2. **A section divider, the same every time**: a black triangulated mesh on
     white, about 10 of them in 127 slides. It's the deck's metronome. Each
     one is followed by a section title.
  3. **Section titles in mixed faces, often rotated** ("Picturing
     Sustainabilitist Aesthetics", "Defining Sustainable Graphic Design",
     "Signs Signaling Sustainability"). The title stays ghosted as the
     ground of the slides that follow.
  4. **Ghost builds**: each slide keeps the one before it faded underneath,
     and a new card lands on top, offset (slides 83–92, 49–50). The card
     stack is how the argument moves, with continuity carried by layers
     rather than by transitions.
  5. **Full-bleed photo with a bold caption** at bottom-left (project credits,
     the speaker slide).
  6. **One word set again and again**: "Sustainable" in six faces, one per
     slide, on white (56–61). This is the "repetition is a layout" rule
     ahead of its time.
  7. **Diagrams**: Venns that build (2, 8–10), the futures cone, a process
     map.
  8. **Documentation**: book spreads and project photos, many of them raw
     Acrobat or Chrome screenshots with the menu bar showing (73–77,
     113–121). This is the weakest material. Kristian: "that's sort of
     laziness." It's now a rule in RULES.md: "Your own screenshots aren't
     either."
  Against the current rules: every slide carries color or image to all four
  edges, which agrees with "Full-bleed is a hard rule for talk decks". The
  ground palette is a muted, earthy set, not the Wjerk ramps. Typefaces
  change from slide to slide, while ground and divider hold steady, so the
  variety lives in the faces, not the layout grid. That's an answer to "one deck should
  not read as five decks": the fixed parts are the divider and the grounds,
  not a short list of templates.
- **The AY26–AY27 Figma decks, read.** File "AY26 – AY27 Lectures and
  Presentations": 21 decks, about 1,700 frames, sampled at 6–12 slides each
  (about 140 renders). The "FEC: Feb 13 Strategic Plan" page is diagrams, not
  slides. What recurs, most-used first:
  1. **The tilted-card pile.** The most common build in the file. A statement
     sits on a card, a rectangle a few degrees off square. Each click adds
     another card on top, slightly rotated and offset, and the cards underneath
     stay visible ("PDFs", then "Portable Document Format", then "Encapsulate
     ALL…"; AlphaSignal, ParaSignal, InfraSignal; the DI co-major cards). The
     Figma frames are literally copies with one more rectangle each. It's the
     2021 ghost build without the fade: the pile *is* the argument so far.
  2. **A public-domain painting as the ground, with its credit always in the
     same place.** Rawpixel CC0 engravings and paintings (Kandinsky, Munch,
     Korin textiles, Library of Congress photos) go full-bleed, usually under a
     full-frame tint rectangle. The credit is a text box at the same spot on
     every slide (top right, about a quarter of the width). One image holds a
     whole section, then changes when the section does.
  3. **Slides numbered by section.** Frames are named 000, 100–105, 200–203,
     300–311, 400–407: hundreds for the section, units for the slide. This is
     only how he keeps the file organized while working. The audience never
     sees it, so it isn't a design move.
  4. **A slide library reused across talks.** The personal talks (K "Life and
     Times", HAM, PPP, CMP, Hopkins, Copyright) share whole slides: the HELLO
     opener, the "Who are you & why are you here?" poster collage, People
     Processing Plastic, BauErden, the contact card. They are modules, copied
     from deck to deck.
  5. **The HELLO opener carries live data**: current CO₂ in ppm, against 350 ppm
     ("safe") and the readings a year and ten years earlier. The reading is
     updated each time (424.81, 426.08, 428.62, 430.93). There's a HALLO
     variant too. Closers are fixed as well: "The End!?" over a strip collage,
     or a THANKS / contact card on dark with the same text ghosted behind it.
  6. **One giant word, often rotated, breaking the edges**: Peirce, Myth!,
     SEMIOTICS!, GNU, Designers, PIXELS, cat-ness. This confirms the systems
     deck's BREAK/LUNCH move as a habit of long standing, not a one-off.
  7. **Persistent navigation** (chair-ness only, the newest): a FORM / CONTENT /
     CONTEXT header and a SOLID → LIQUID footer, with the current part lit.
     The talk's structure stays on screen.
  8. **Slice and offset**: one painting repeated as clipped vertical strips at
     different offsets ("Mending the Nets", the FEC faculty-meeting decks), and
     strip collages behind the closers.
  9. Smaller moves: hand-drawn loops and arrows over cutout objects (the
     Form/Content/Context Venns), before/after pairs ("1940s / Now…"), an
     engraving diagram (book → arrow → book), a quadrant of four labeled
     options, and printed matter photographed in the hand.
  Weak spots, the same as 2021: web pages screenshotted (Creative Commons
  license page, Fresh Press site), and one slide still shows a font label
  ("SportingGrotesque-Bold"). Websites wait for a real case: the next
  time a talk needs to show one, solve it there (he agreed, 2026-12-01).
  Genres in this file: lectures (semiotics,
  futures, file types), personal and portfolio talks built from the slide
  library, institutional decks (DI co-majors, degree plan, faculty meetings:
  paintings plus card piles), and one workshop (Risograph).
  For the HTML side, the gaps against `talk-deck/` are: the card pile (cards
  that stay, rotated), an image ground for a whole section with a fixed
  credit slot, a way to share slides between decks, the live-data opener,
  persistent navigation, and the strip slice.
- **Where the shared image cache lives: Dropbox, decided.** Each deck's
  images go in `Dropbox/2 Teaching/lectureScripts-files/<lecture-folder>/`,
  next to the repo rather than inside it. Reusable stock lives in
  `Dropbox/visual-library/`, mainly `etc.usf.edu/` (ClipArt ETC engravings,
  TIFF). That replaces the `~/Media/commons/` proposal. Recorded in RULES.md
  "Presentations: local files, never hotlinks", along with ClipArt ETC's
  50-items, non-commercial, credit terms. Still open: how a deck build
  resolves those paths (symlink, a copy step, or a path setting), and
  whether the other sources in `visual-library` (RawPixel, Noun Project,
  BigStock, CreativeMarket) need license notes of their own.
- **Talk-deck prototype: `talk-deck/index.html`.** It's the HTML/CSS
  version of the 2021 deck's moves: frames placed on a 12 × 8 grid and
  allowed to overlap (the InDesign way of working; Kristian finds Figma
  weaker at overlapping layouts and fiddly type), click-by-click card builds
  with an offset block, `data-over` ghosting (the slide underneath shows
  through the new ground at 20%), one generated mesh for every section
  break, engraving masks, and grounds whose type pairings are all
  contrast-checked (6.56:1 and up). Sample text from the 2021 deck. Found
  on the way: kit.css already has `.divider` (an `hr` rule with margins),
  so the deck's is `.section-break`.
  **Three genres, not two** (Kristian): (1) the simple unattended slideshow
  (chair-ness projections, Wjall), (2) the talk decks lectureScripts builds
  now, which come out type-heavy, and (3) this one: image- and
  graphics-heavy, layered, with the storyline built alongside the lecture.
  What makes the 2021 deck his peak is "how much it focuses on images,
  layering, building a storyline along with the lecture". Open: does (3)
  replace (2) as the default talk deck, or sit beside it? And should the
  "closed set of layouts" rule apply to (2) only?
  The Figma file "AY26 – AY27 Lectures and Presentations" has since been
  read (two entries up).
- **How the HTML decks were made (looked up 2026-12-01).** There's no shared
  template or generator. Each deck is one hand-built HTML file, made in
  Claude sessions in its own repo, and each started as a copy of the one
  before (DI200 wk1 → wk2 → wk4 → wk5 → systems share the same
  section-ground comment block). What guided them: this repo's RULES.md
  (through the bjorn-design skill and a lectureScripts memory that says
  slide rules live here, not in a SLIDE-STYLE.md), a lectureScripts memory
  that DI200 decks must be dark, and the habit of keeping dated
  `YYYYMMDDHHMM-` copies (chair-ness has 20+). Tools: kit tokens pasted
  into each file (`drift.py` fixed the stale pinks 2026-10-26),
  `contrast.py` (the ratios in each header), `figma-slides.py` in
  lectureScripts (Figma page to markdown), and `fetch_arena`/`commons` for
  images. All seven load their fonts from Google Fonts, which breaks the
  self-host and no-hotlink rules. Kristian on which decks are working:
  "the chairness and the systems thinking decks are really starting to get
  somewhere."
- **The 2021 mesh found:** `Dropbox/visual-library/BM patterns/
  everything-is-connected.tif`. It traces back to Kristian's own ink
  drawing for "Everything Is Connected" (2009 MFA thesis; masters in the
  thesis folder, see RULES.md). So it's a mark of his from 2009 to 2021,
  not stock. The prototype's section breaks now use it
  (full width from the top, 16:9, 2400 × 1350 mask) instead of a generated
  stand-in. Also added from that folder: `woodgrain-drawn.tif` (Kristian
  has used it a lot; a tint behind the handshake slide) and a 50% center
  crop of `VoronoiGrid.tif`, which he finds too detailed at full size. The
  crop is made but not used in the deck yet.
- **PPSigns-and-Symbols: 962 bitmap symbols** ("a folder of wonder").
  Contents are summarized in RULES.md under "Presentations: local files,
  never hotlinks". Open: the Pepin Press license terms (not checked), and
  whether a contact sheet of the folder should live in Dropbox beside it so
  picking a symbol doesn't mean opening 962 TIFFs.
- **Engravings are masks, not images.** Kristian's InDesign practice: the
  ClipArt ETC TIFFs are bitmaps, so white drops out and the black takes any
  swatch. The web equivalent is a CSS `mask` over a `background-color`. The
  new `scripts/bitmap.sh` turns a TIFF into a 2000px PNG with the engraving
  in the alpha channel. Tested in four kit pairings; see RULES.md
  "Presentations: local files, never hotlinks".

### 2026-11-30
- **RULES: "Layout: the spread, two archives side by side".** A candidate
  pattern from haroldbennett.co.uk, not shipped yet, so not in `kit.css`.
  Use only when the two columns talk to each other; HTML order is the
  mobile order; independent scroll from `55rem`. Display size left as ASK ME.
- **`CHECKLIST.md`.** A new-project checklist for any OOKB, Wjerk or
  personal project, pointing into RULES.md. Moved here from the private
  wjerk-notes repo, since it covers every project, not only Wjerk.
- **RULES: "Book documentation: a finished book on the web".** How a made
  book is shown as an object (catalog card, book page, case study): a
  number per book, one flat cover shot at true proportion, depth baked into
  the photo, a fixed two-line caption, status as one checked word, a spec
  line. From a read of Set Margins' catalog.
- **Transparency: the receipt** (`transparency.md`, RULES.md
  "Transparency"). A spec line with cost, materials, who got paid and
  kg CO₂e; a draft method (reused paper counts as zero fiber); sources
  (Set Margins, Buffer, Revoy, Orange Hat, Patagonia, Allbirds, Low-tech
  Magazine); a first draft for *A Library* with the TKs only Kristian can
  fill. Same night: two receipts, production for what's made and
  provenance for what's collected; library.wjerk.shop gets Acquired /
  From / Paid / When fields, a dated summary line on the shelf label, and
  its affiliate earnings published. Every count dated (the book drew 439,
  the repo's sync held 538, the live site said 571).
- **Wjavelength: why "Most liked" stayed empty, and the fix.** 214 votes had
  landed on 214 different sets. With thousands of possible trios, random
  dealing never repeats one, and one vote per person per set meant two voters
  could never reach the 3-vote floor. Now the voter deals one card in four from
  `/api/second-looks`: sets someone liked, blind, that this voter hasn't given a
  second look. A second look is its own vote (new `look` column, unique per
  voter, set and look; migration `0002`). **Go-to set** = at least 2 yes and no
  more than one no in four, so one person liking a set twice on separate looks
  qualifies. That's the working answer to "how do we get reliable combos" for
  an audience of about two.
- **Results page rebuilt as a readout to use, not just a scoreboard.** Order:
  go-to sets, trady's 13 kits, sets liked once and waiting, pairings liked
  and not, how close to the line, turned-down sets, scale pairings (see
  "Pairs, not colors" below; a first draft rated single colors). Every set card shows the three roles with
  swatch, token, hex, ratio and grade, plus **Copy tokens**, which copies
  `--color-bg / --color-text / --color-accent: var(--token)` ready for any
  project that links `kit.css`.
- **trady votes on its own kits.** toreallyappreciatedesignyou has "These
  colors? Yes / No" in its header (`vote.js`), voting on the kit on screen,
  not the ending. It posts cross-origin to Wjavelength's `/api/vote` (CORS
  allows trady.ookb.co and localhost only; new `source` column). All 13 kits
  pass `validTrio` as they stand, so their votes merge with the voter's.
  `--wjerk-black` and `--wjerk-white` are aliases, so the site knows them as
  `black-9` and `white-0`. The kit list now lives in three places
  (trady.css, trady's `vote.js`, `site/src/lib/trady-kits.ts`); change one,
  change all three.
- **Pairs, not colors** (Kristian, same day): "the individual colors don't
  have a good/bad on their own, only in relationship to other colors." The
  results page's single-color tallies (best grounds, best accents, light vs
  dark ground, by scale) are gone. Now in RULES.md. Replaced by pairings,
  liked and not liked side by side (accent on ground, text on ground, 2+
  votes), and scale pairings ("pink on yellow", 3+ votes).
- **How close to the AA line people like** (new "How close to the line"
  section; yes share by contrast band). First read, small samples, 222 votes:
  text right at the line (4.5–5:1) 50% yes, text at AAA (7–10) 80%. Accent
  flatter: 60% at 4.5–5, 74% at 5–6. Tentatively, accents can sit close to the
  line and text wants room above it. Recheck once there are more votes.
- **The voter curates now.** Of every four cards: one second look, one fully
  random (exploring), two drawn toward liked scale pairings (`/api/taste`:
  twelve random valid sets, one picked weighted by the square of a smoothed
  score, so an unvoted pairing scores 0.5 and nothing is ever impossible).
  **Turned-down sets aren't thrown away:** about one second look in four is a
  set voted down, and the results page keeps a "Turned down" record.
  **Taste drifts:** curation weights a vote by age (half-life 180 days); a
  person can get the same second look again after 90 days, and the new vote
  replaces the old. The results page still counts every vote at full weight.
- **The map** (`/map`): all 177 colors against each other, 31,152 ordered
  pairs; 10,362 pass AA and 6,770 pass AAA. Two views, by grade or by the real
  colors (passing pairs only). Votes are marked on top: pink for liked, an ink
  cross for voted down. The step lattice from 2026-11-09 shows up as a
  pattern you can see, so the votes can be read against it. Canvas, with
  arrow-key selection and a sticky readout above it.
- **trady's vote, redesigned (twice):** "These colors? Yes / No" pills looked
  thrown on; a big paper card beside the credits took too much room and fell
  below the fold. Now a small card of its own, `position: fixed` in the lower
  right, in a set Kristian chose: `white-1` ground, `yellow-9` text (18.5:1),
  `pink-5` for the label, the offset outline and a pressed Yes (4.6:1 both
  ways). Tilted −7deg (accent tilt). "Do you like this color combination?",
  the kit's ground / text / accent as chips with token names, square Yes / No.
  Fixed colors in every kit and in dark mode ("Objects keep their own paper
  and ink"); ink focus ring. Under 55rem the page gets 15rem of bottom padding
  so the credits can scroll clear of it. Also fixed in passing: a one-word
  ending ("isgraphicdesignart") stretched the headline past a phone screen,
  because the h1 is a flex item; `min-width: 0` lets it break.
- **trady curates now** (`/api/deal`). trady paints one of its own 13 kits
  before first paint, then draws from a batch Wjavelength deals it: about half
  trady's kits and the picked sets (trusted, but a no still counts), a quarter
  sets liked once and waiting on a vote, a quarter fresh sets drawn toward
  liked pairings. `?dark=1` / `?aaa=1` follow the visitor's settings. A dealt
  set goes on `<html>` as inline `--kit-*` tokens with `data-set="ground text
  accent"`, which the vote card reads. Taste weighting moved to
  `site/src/lib/server/taste.ts`, shared by `/api/taste` and `/api/deal`.
  Left out on purpose: oblique (would test card-on-ground, and it carries the
  OOKB colors deliberately) and onething (private; colors shouldn't move in a
  task app).
- **First picks** (Kristian, 2026-11-30): `earth`, `earth2`, `creamy`, plus
  trady's brick, umber, cream, mustard, pink, lilac and night under their
  kit names. Only trady's copy of `kit.css` re-synced so far; `sync.py --all`
  would update nine more.
- **Picked sets got real names** (same day). Kristian's rule: two words,
  ground's thing then accent's thing, things not adjectives, conceptual, no
  color words or numbers, lowercase-hyphenated. Now in RULES.md and enforced
  by `pick.py` (which also refuses taken names and has `rename`; before that,
  adding a taken name silently replaced the set). earth / earth2 / creamy
  became coal-lantern / slate-candle / butter-jam (his choice from my first
  suggestions); trady's seven became notepad-eraser (cream), almanac-stamp
  (mustard), kiln-spark (brick), library-valentine (umber), parade-confetti
  (pink), seance-ink (lilac), blackout-neon (night). trady's own kit names in
  trady.css are unchanged.
- **Set pages** (`/set/<ground>/<text>/<accent>`): every set is findable
  by its three tokens, which are its ID (no numeric codes needed; names are
  only for picked sets). Shows the set as a poster, ratios including accent
  on text, its votes (second looks, trady), its two pairs across all sets,
  and votes by month. Linked from every results card ("Open") and from the
  map's readout, which lists the voted sets a pair was in. Word bank for
  naming added to RULES.md from a noun count of Kristian's writing.
- **/rules rewritten as a short guide** (Kristian: "bleck", then "ship it").
  For designers and students who land on Wjavelength and might use the kit,
  and for him in a future project. Eight short sections in his voice, first
  person, each with a live visual from kit.css: pink is home, paper and ink,
  steps decide contrast, lines not boxes, type, sets (the picks as chips
  linking to set pages), your settings win, using it. The whole RULES.md
  moved to /rules/full, linked top and bottom.
- **Footer redone like a.wjerk.shop's:** plain stacked lists in full ink, a
  1px rule, links in cornflower (cornflower-6 light 7.38:1, cornflower-3 dark
  10.50:1) with a thin underline; hover only turns a link to the accent, no
  fill. The layout's nav `ul { display: flex }` was catching the footer lists
  too; `.foot ul` resets it.
- **"In use" footer on Wjavelength** (`site/src/lib/in-use.ts`): the public,
  live projects built on the system, Library and Wjeather first (most
  palette, best use on data), then trady, oblique, Wjall, Wjaffle,
  Wjunderkammer, Wjord, Bjorn Means Book, Teaching, kristian.bjornard.com.
  Left off: onething (private), wjorth and di200-fieldnotes (not live), and
  a.wjerk.shop (already linked in the footer sentence).
- **Vote on a set page.** Yes / No on any set page the voter could deal
  (same browser id and API as the voter; voting again changes the answer;
  this browser's answer shown pressed). So a set you find on the map or
  compose by URL can be voted on directly.
- **OOKB colors are still Wjerk colors.** `--wjerk-med-gray` (#858479) is the
  legacy `@ookb-gray`; `@ookb-pink` (#EC4079) was a brighter pink than
  `--wjerk-pink`. On oblique's gray, brown-8 text is 4.80:1 (AA), the yellow-0
  card color 3.55:1 (large only), and the OOKB pink 1.00:1: same lightness,
  decoration only.
- **Open: other relationships to vote on.** The voter only deals
  ground/text/accent sets. Untried: large-type-only pairs (3:1, display
  type), non-text contrast for rules and icons (3:1, WCAG 1.4.11), same-scale
  sets (monochrome), and text-to-accent relationships beyond the 30° hue gap.
- **Picked sets ("USE THIS").** Kristian didn't want a passerby marking
  sets for him, so picking happens in the repo, not on the site:
  `scripts/pick.py add <name> <ground> <text> <accent>` checks AA and writes
  a `[data-set="name"]` block between `/* ---- picked sets ----` markers at
  the end of `kit.css` (bg and surfaces from the ground; text, muted, subtle,
  borders and frame from the text; accent and its hover from the accent;
  `color-scheme: dark` on dark grounds). `contrast.py` leaves that block out
  of the default audit and checks each pick on its own. Wjavelength reads the
  block at build: a "Picked: use these" section at the top of the results
  page, a USE THIS stamp (Basteleur, 8deg, ink) wherever a picked set shows
  up, and each pick's `data-set` with a Copy button. Redeploy the site after
  picking. No sets picked yet.
- **Partly answers "should votes feed back into the kit?"** Go-to sets and
  trady's kits are now a copyable shortlist. Still open: when a go-to set has
  enough votes to be written into RULES.md as a named, approved trio.

### 2026-11-29
- 3p.wjerk.shop (PPP) draft `poster.html`: **a printed poster rebuilt as a
  page.** Start from the poster's own flattened art (the 8100×13200 JPG), paint
  out its text boxes, and lay them back as live HTML on top, positioned in % of
  the art and sized in `cqw` so they track the art at any width. Below the
  width where the poster's text gets too small, the art splits into crops and
  the boxes stack between them; the labels baked into the art get a real
  ordered list (visible on phones, visually hidden on wide). Second poster
  (texture frame around a white sheet) became the essay's frame: a grid of
  close-ups, side columns that stretch with the text.
- Finding: match the poster's actual faces before guessing. The InDesign file's
  strings named Work Sans (OFL, already in libreFontLibrary); Kristian
  confirmed it. Syne stays for "PPP" and the URL.
- PPP is a project with its own palette (white, ink, red #D92A2F at 4.86:1 on
  white; plywood ground #DDC59A takes #B81F25 for large text only, 3.84:1).
  It is not on kit.css: the identity predates the kit and lives on the station.
  Open: whether project identities like this should be listed somewhere as
  sanctioned exceptions.

### 2026-11-28

- **Newsreader Light Italic at its display cut (Wjall).** Wjall's setup sentence is set in Newsreader Italic, weight 300 at 36px (200 at 28px was too fine: the 72pt cut's hairlines thin out when it's set small), with `font-variation-settings: 'opsz' 72`: Kristian prefers the bigger optical sizes' serifs ("the BIGGER optical size versions have nicer serifs"), so the display cut is forced even at ~30px. Self-hosted from Fontsource's variable file (the Google Fonts version, opsz 6–72, wght 200–800), 147 KB. Labels under the blanks stay in the sans. Italics need a little right padding in a field, or the last letter clips. The editable blanks are cornflower-7 (12.05:1), a shade apart from the ink, chosen from a drawn lineup of seven (ink, pink-7, navy, cornflower-7, green-7, purple-7, orange-7).
- **Typographer's marks everywhere.** New RULES.md section: curly quotes and real apostrophes in all text people read; data from elsewhere gets them when shown or built. First applied across Wjall (pages, the how-to channel, and the player for every channel).
- **The form is a sentence (Wjall).** Wjall's setup was three preset cards
  and an Adjust panel. It's now one sentence with blanks: *Play [channel] in
  [the order I arranged it ▾], and [I'll click through it ▾].* Each blank is
  an ink-ruled control set in the sentence's own type (2px ink underline, no
  box), with `field-sizing: content` so blanks fit their words. Every blank
  is a real labeled control. It takes the library's lesson ("put new
  information into text that's already there") all the way: the
  description *is* the form. Kristian: "What! Yes let's try that!!??"
  Candidate signature.
- **The instructions are the tool's own output (Wjall).** The help text
  became an Are.na channel, *How to make a Wjall*, arranged the way it
  explains (text, image, text, image), and the home page plays it until a
  channel is entered. The docs demonstrate themselves and are edited where
  the content lives. Keys moved into the player's own hint.
- **A tool's home page shows the tool working (Wjall).** Wjall's home page
  was a narrow form column, one of the Tells. It now has a live preview of
  the show beside the form: the real `/play` page in a frame, filling the
  right half edge to edge on desktop and sitting under the intro on a phone.
  It plays a shuffled sample channel (chair-ness) until a channel is
  entered, then that channel, always on a timer (or still, for
  `prefers-reduced-motion`). Kristian chose this over a pin-wall background
  and a tighter single column, because "it shows people what Wjall does
  before they read a word." Same idea as wjeather, where the screen is the
  forecast. Candidate for RULES.md "Signatures" if a second tool takes it
  up. The label on the dark preview is `--wjerk-white` on `--wjerk-black`
  (13.73:1).
- **Three new Bjook books from the wiki and the Sentence-a-Day files**, in
  `~/Code/sentence-a-day/books/` (outside this repo, by the Bjook rule that
  manuscripts aren't the kit's to publish): *A Sentence A Day, 2019* and
  *2021* (poems: each month a poem, each day a stanza) and *The
  Sustainabilitist Manifesto* (poems: one principle per page). Plus *The
  Libre Designer No. 1* as a paper. Prose set in the poems kind needs the
  hanging indent off (`.line { padding-left: 0; text-indent: 0; }` in the
  book's `style.css`). That workaround is the first concrete argument for
  `kind = "prose"`. Added `type-questions.md`.

### 2026-11-27

- **A Library: the essay's books as green spines.** The books the
  essay names that are in the catalog (the three Jerome Agel books,
  *Climates*, *Eternally Yours*, *How Buildings Learn*, the two Eno
  records, and Bayard's *How to Talk About Books You Haven't Read* once
  the essay quoted it) get a green block under the spine, overprinted by
  the black outline and title. Knocked-out solid spines came first; he
  switched to overprint so the drums needn't register. Bjook's new
  `[shelf] second_spines` (a list of slugs); the cover, one ink, stays
  plain. RULES: the highlight tell gets the reason that passed;
  the riso green's list grows; the registration rule notes the exception.
- **US English is the house spelling.** New tell, "British spelling by
  default": he writes in US English, and another spelling needs a reason
  from the project. The library repo and this one were converted the same
  day, apart from the rule's own examples and the Are.na `favourite` field.
- **Typographer's marks reach the data.** Book titles, authors and
  publishers get curly quotes, apostrophes and spaced em dashes in the
  library's sync (`scripts/lib/typeset.mjs`) and in Bjook's shelf loader,
  so spines, index, cover and site match. RULES.md "Typographer's marks
  are set at build" now says so.
- **Library ↔ bjornpaedia links.** His idea: each book on the library
  links to its bjornpaedia page, and the wiki's book and author pages link
  back. `sentence-a-day/sad2021tw/scripts/library-links.py` matches by
  ISBN, then title; 28 book pages and 47 people on the first run. RULES
  "The family web" gets the pattern.
- **Links are underlined, for now.** The library had none: Tailwind's reset
  takes the underline off and nothing put it back, so a link and plain text
  in the same ink looked the same (fails WCAG 1.4.1). Plain HTML underlines
  site-wide for now. Open: an art-directed Wjerk link style, his to design.
- **A Library: the green spines point back from the text.** Each book the
  essay names in italics is underlined in green (black words, green line,
  a drum each); in the index, a small green spine beside the entry. Five
  index marks were rendered side by side: spine (chosen: "simple,
  noticeable, non-intrusive"), a disc under the page number ("a little
  heavy"), a ring, an asterisk ("too little"), an underline ("too much").
  Index titles stay roman: every entry is a title, so italics would mark
  nothing. Open: whether 6.5pt survives the riso (proof sheets 18–19).
  The cover (one ink, gold on black paper) marks the same books as solid
  gold spines, titles knocked out: gold is opaque on black, translucent
  green wouldn't show, and a second cover layer wasn't wanted.
- **Precise data, gathered display.** His call on the library's tags: keep
  each tag exact in the source (Copyright, Public Domain), and gather small
  ones under a broader shelf on the site only (The Commons). The menu lists
  shelves of five books or more; the long tail stays one click away from
  any card. The data stays true; the browsing gets readable.
- **The empty shelf.** When a search matches nothing, the message stands
  on the bare plank where the books would be, in Basteleur, big
  (clamp 2.25–5.5rem), lined up with the page title: the emptiness is
  the content. His call, 2026-11-27.
- **The book card's "see also".** Notes / Buy / Borrow / Look up as a ruled
  two-column list under the details, like the cross-references at the foot
  of a catalog card.

### 2026-11-26

- **A Library, the shelf book** (`~/Code/library/book`, Bjook's new `shelf`
  kind; bjornmeansbook.com/a-library). Every book in the library as a spine
  on one shelf through the whole book, the 13 roster faces as an undercover
  type specimen, the Pratchett "library" quote as a running line after
  Agel and Fiore, the bear-and-book Bjorn Means Book mark, an index with
  page numbers first, and a cover of the whole library at once. Riso in
  black and green, French fold on old one-sided 11 × 17. RULES.md: new
  "Shelves" (under Bjook) and "Risograph" sections; "one source, many
  outputs" and giving away the files under "Open by default"; the tell "A
  highlight with no reason"; a draft of general habits ("Make it from
  what's true") under Signatures. Tried and cut: black spines for the
  commons books, an Ex Libris page (the seal exists in Dropbox).
- **Decided** (same day): the book counts every book in the Notion
  catalog, not only the office shelves; the cover prints gold on black
  paper from a black-on-white master (Bjook `[cover] riso`); riso inks
  don't become kit tokens: "Risograph is just an output method."
- **Answers to the WHYs** (same day): ink-as-voice is *A Library*'s logic,
  not a rule; green was a callback to *I Seem to Be a Verb*, not a house
  second color; reusing collected materials first is a standing rule and
  a climate design goal (Ethos); a gesture can cross the fold, reading text
  can't (Bjook); the system exists to be a design intelligence, and the
  rules can be the work, as in conceptual art (Ethos).
- **Open, for a future day: a tool-page template.** One plain HTML file
  (like `slideshow-template.html`) that rolls out the five-minute version:
  kit.css linked, header with title and blurb beside the tools, the content
  area, the footer order with About / Colophon / Elsewhere and small print,
  and the stamp for the one action (Basteleur is already in
  `tools/slideshow/fonts/`). Also a place to explain the tools in plain
  words, which Kristian is still working out how to do.
- **New RULES.md section, "Signatures: what makes it a Wjerk project."**
  Kristian: the projects are one aesthetic universe that should evolve its
  own look, so a Wjerk project is recognizable without leaning on cream and
  ink. Catalogd ten recurring moves with their source projects (the stamp,
  the tilted card on its pile, objects keeping their own paper and ink, drawn
  to scale, the plank, the label on the structure, ink-ruled controls, the
  face named in itself, the elsewhere list, the footer order). Rule: use at
  least two, contribute one, record how each evolves. The bjorn-design
  skill now names the signatures at every project kickoff.
- **Library (`~/Code/library`, library.wjerk.shop): books as spines.**
  bjornmeansbook's shelf (bjook.css: flex row that wraps, each item
  carrying its own piece of board) reused with the covers turned into
  spines. Findings worth keeping:
  - **Every 1–3 step tint passes with Wjerk Black**, so 33 spine colors are
    free: all AAA at 7.15:1 or better except pink-3 at 6.30:1 (AA).
    Spines keep their paper and ink in dark mode, like bjook covers.
  - **Color by series, then publisher, never two neighbors the same hue.**
    A run (Dirty Furniture 1–6, Are.na Annuals, Codex) is one tint, the way
    matched sets look on a real shelf; a publisher keeps its hue with the
    step varying.
  - **In `writing-mode: vertical-rl`, `flex-direction: row` runs down the
    spine.** `column` runs sideways and overlaps title and author.
  - **Spines are drawn to scale** (inches × a clamp()ed `--inch`), from
    caliper measurements in Notion first, then Open Library dimensions,
    then page count; widened to 24px minimum for WCAG 2.5.8 targets.
  - Open: a display face for the site title and spines (system stack for
    now), and whether the board colors should become kit tokens, since
    two projects now share them.
  - **Spines rotate through 13 roster faces** (Work Sans, Libre Franklin,
    Gentium, EB Garamond, Crimson Pro, Newsreader, Plex Mono, League
    Gothic, Young Serif, Space Mono, Bricolage, Fraunces, Basteleur), one
    weight each via Fontsource, chosen like the color: a series shares a
    face, a publisher keeps a "house face", neighbors differ. A
    `--spine-scale` per face evens out apparent size (League Gothic 1.35,
    Space Mono 0.9). Credited in the footer with each name set in its face,
    per "Typography: the roster". Kristian's idea. The site title stays system
    sans on purpose: "let the spines have all the fun" (answered 2026-11-26).
  - **Boards run wall to wall while the books keep a margin:** each item's
    board is an `::after` at `left: -100vw; right: -100vw` behind the
    books (all one color, so the overlaps don't show), and the clipping
    (`overflow-x: clip`) sits on the padded outer container, not on the
    list inside the padding. Padding sets where content stops; the clip
    sets where decoration stops. Reusable for any full-bleed rule under
    inset content.
  - **Tags as browsable shelves: tried three ways, kept the plainest.** A
    wrapping link list took a screen of height on a phone; tag "spines" on
    their own mini board (height from book count, square-root scaled) were
    charming but still crowded and forced long names onto two lines. Shipped:
    a native `<select>` ("Browse a shelf"), styled like the search input
    (2px ink rule), one line on every screen. Lesson: a metaphor that
    already carries the main content (spines) gets noisy when repeated for
    navigation. From 55rem the header is two columns: title and blurb left,
    search and shelf menu right.
  - **The count lives on the shelf, as a library shelf label:** a small
    paper-and-ink card (`--wjerk-white` / `--wjerk-black`, rim in the
    board's lighter top) centered on the first board's front edge:
    "Typography · 34 of 441", or "All 441 books, A to Z". Takes no header
    space and borrows a real library convention instead of a UI one. Tried
    and dropped the same day: filtered-out books kept as faint outlines
    (matches slid to the front with `animate:flip`, or stayed in place to
    show where they fall A–Z). Striking, but too clever: a page of empty
    outlines to scroll past. The card was enough.
  - **"Show all the books" as a wjavelength stamp:** the vote stamp's recipe
    (Basteleur bold, uppercase, `0.12em` rule in currentColor, -8deg, a
    150ms scale-in from 1.6) reused as a button, `position: fixed` over the
    top-left corner so the way out of a filter stays in reach while
    scrolling. Colors from the wjavelength results (214 votes, 2 people,
    2026-11-26): best accent goldenrod 94% yes, dark grounds 82% vs light
    59%. First tried `--wjerk-goldenrod` on `--wjerk-black` (6.50:1), fixed
    top-left over the title; then moved under the search tools it resets,
    with a 2px rule instead of 0.12em, and six AA colorways compared
    (pink 3.75:1 and orange 4.12:1 on black ruled out: AA-large only, and
    the stamp gets small on a phone). Kept: cream (`--wjerk-white`) on
    `--wjerk-navy`, 9.55:1, the one cool color on a warm page. Hover and
    press swap the pair. First a plain onething `.btn`, which was clear but
    forgettable. Candidate: the stamp as the kit's "one loud thing" control,
    for a single escape or confirm action per page.
- **`scripts/contrast.py find` crashes on `wjerk-black`** (KeyError on
  `var(--wjerk-white)` while resolving the semantic layer). `pair` works.
  Not fixed yet.

### 2026-11-25

- **Scroll drift, revived from 2013. Shelved the same day:** the draft didn't
  work, and the idea waits until the brief is clearer. The Worker is
  deleted; the source stays. (It was at
  kristian-bjornard-com-draft.ookb.workers.dev, source in
  `~/Code/kristian-bjornard-com/draft/`). `ookb.co/ideate.html` (Aug 2013)
  moved each section at its own speed and jumped back to the top at the
  bottom, so the scroll felt endless. The draft keeps the idea and fixes
  what 2013 missed:
  - It's on only at `55rem` and up, with motion allowed. Reduced motion
    gets the static page (RULES.md "Viewer settings").
  - The loop only fires for wheel and touch scrolling. Pressing Tab turns
    the drift off for the visit, so keyboard users are never thrown back
    to the top.
  - Plain JavaScript, no jQuery.
  - Tuning: the first try had rows rushing up into the bio (2013's
    converging speeds), and the text overlapped. Now the header rushes up
    and each row lags a little more than the one above it, so the list
    opens up and stays readable while it moves.
  - Second "Motion" case where the motion is the page's identity, not a
    meaningful-state cue like wjeather's wind or onething's stamp. Open
    question: does RULES.md "Motion" need a line for that kind?
- **The 2013 personal page used the OOKB palette:** pink `rgb(236,64,121)` on
  `@ookb-gray` with brown line work. That palette is already recorded in
  RULES.md "Color: the original Wjerk palette", so this only confirms its
  date.
- **Front-door links set to `cornflower-6`**, following a.wjerk.shop (7.38:1
  on the White). In dark mode they use `cornflower-3` (10.50:1 on
  `brown-9`). The page had been showing the browser's default blue, which is
  one of the RULES.md "Tells".

### 2026-11-24

- **Link rows on subgrid** (kristian.bjornard.com front door,
  `~/Code/kristian-bjornard-com`): a list of links is stacked on a phone
  (label, link, note), and from `40rem` each `<li>` becomes a
  `grid-template-columns: subgrid` row of a `max-content max-content
  minmax(0,1fr)` list grid, so the columns line up down the whole list
  and the note column takes the rest of the width. No page cap; the
  bio paragraphs keep the 40rem measure. Candidate pattern for the
  teaching-site rows. Label is `--color-text-muted` on `--color-bg`:
  7.34:1 light, 10.49:1 dark.
- **Wjavelength's voter rebuilt around one decision** (`site/`): the set is
  the only thing on screen, and you answer it with a gesture. From oblique:
  the card fills the screen, the poster line is big fluid type, and it's set
  in Basteleur (Velvetyne, OFL), copied from oblique. From onething: the next
  two sets sit tilted behind (pile tilt 1.5–4deg, front card a third of
  that), and a vote stamps YES/NO at 8deg in the set's own accent (already
  ≥4.5:1 on its ground) before the card leaves toward the answer's side.
  Under reduced motion the stamp shows and the card goes. The type never changes
  between cards, so the vote stays about color. After each vote, one line
  with the answer and the two contrast numbers; the "you said yes to" list
  is gone. Decided with it: the visual record of taste belongs on Results,
  not the voter (open: make Results more visual).
- **Tells open with the worry** (RULES.md): "The worry behind every tell: a
  design the average decided." His words.
- **No overall page cap** (RULES.md, "Layout: mobile-first, the browser's
  own flexibility"). Answered for Wjavelength: its 72rem centered wrapper
  is gone, content runs to the gutters, and paragraphs keep a ~40rem
  measure. Its fixed-count grids (home cards, palette originals, results
  two-up) now wrap with flex so a short last row stretches.
- **Equal columns of plain text aren't the feature-card tell** (RULES.md,
  "Tells"). Answered while checking Wjavelength against the skills: its
  home page has three equal sections (heading, paragraph, link, under a
  rule) and that's fine. The tell is the icon-and-box card.
- **Measured, ruled, or asked** (RULES.md, "Decisions: measured, ruled, or
  asked"; SKILL.md, same title). Every design decision is labelled: a
  measured number, a named rule, or an ASK ME with options. Aesthetic
  judgement goes to him, and his answer is written back as a rule. New
  projects open with one message listing the ASK ME items. From reviewing
  third-party skills in `~/Code/z-skillz` (brand-identity, motion-graphics).
  Still to consider from that review: a defaults-and-exceptions table, a
  render-and-check loop for PDFs and decks.
- **Tells list** (RULES.md, "Tells: defaults nobody asked for"; summary in
  SKILL.md). Reviewed line by line. Each tell is a question, not a ban:
  "these are guidelines over fully fixed immutable rules." Glass and blur
  left off for that reason. New rulings recorded with it: stock HTML is
  fine unless it fails accessibility; custom icons yes, emoji and stock
  icon sets no; made-up stats never.
- **Pink is the home accent, not the only one** (RULES.md, renamed
  "Color: pink is the home accent, not blue"). Any bright Wjerk color can
  be a project's accent, contrast-checked.
- **Accent sets for every bright hue** (RULES.md, same section, "Accent
  sets"). Six tokens per hue, light and dark, chosen by the method that
  reproduces pink's set exactly. Findings: pink, red, orange and purple
  pass at step 5; goldenrod, cornflower, green, blue and yellow need step
  6, which turns goldenrod and yellow olive-brown (ASK ME before using).
  Accent text on the light tint must use the hover step. And a trap: an
  accent override set once also lands in dark mode and fails there
  (orange-5, 4.13:1), so the recipe overrides both modes.
- **Breakpoints: the browser's own flexibility** (RULES.md, renamed
  "Layout: mobile-first, the browser's own flexibility"). As many
  breakpoints as the design needs; intrinsic, wrapping layouts over a
  skinny centered column. 40rem / 55rem kept as starting values.
- **Type scale is a starting place** (RULES.md, "Typography: baseline
  grid"). See the open question above.
- **Gradients and visual choices that carry meaning are preferred**, not
  just allowed (RULES.md, "Structure").
- **The roster, refreshed** (RULES.md, "Typography: the roster"). Fifteen
  current picks in two groups, workhorses and voices, replacing the ~2018
  snapshot as the starting list (the history stays below it). Two rules
  with it: show how much open type there is, reaching into
  libreFontLibrary's ~190 license-checked families; and treat type like a
  specimen where useful (name, foundry, license, shown doing what it's
  good at). Answers the Inter tell: Inter is fine, his picks are more
  interesting.

### 2026-11-23

- **wjeather's sky: day/night for light, not for weather** (RULES.md, "Data
  on screen": the sky splits by day and night; falling weather doesn't).
  Clear and cloudy keep day and night tints; rain, snow and the new
  thunderstorm (WMO 95–99, `orange-1` / `orange-8`, a warning hue and the one
  warm hue the skies didn't use) are one tint at any hour. Six tints. Rainy
  and snowy night were tried (`cornflower-2` / `-8`, `cornflower-0` / `-7`)
  and dropped. Finding: in light mode every night tint is already at the
  darkness floor (L* ~85: `purple-2`, `blue-2`), since step 3 drops the pink
  line under 3:1. A dark storm slate fails the same way (about 2.6:1). The
  key is a By day | At night table, swatches touching with shared 1px lines;
  a 3 × 3 grid was tried and dropped.
- **Sunrise/sunset rule in wjeather** (RULES.md, "Data on screen": a moment
  is a rule, not a tint). Golden Rod rule (`--color-sun`: `goldenrod-6`,
  `goldenrod-3` dark; weakest 5.23 / 6.52:1, so the label passes as text)
  across the sky where the sun rises or sets, snapped to the hour break
  where the sky turns, with the exact minute in the label.
- **Open: cloudy night tint.** `purple-gray-1` now; `purple-gray-2` (same
  lightness as clear night) and a mauve gray (`rgb(220 210 220)`, clear
  night mixed halfway to `gray-2`, not a kit tint) on wjeather's /preview.

### 2026-11-20

- **Static variant of the Tailwind 4 recipe** (`~/Code/teaching-site`): same
  `layout.css` mapping as wjeather, with `@sveltejs/adapter-static` and
  `prerender = true` instead of the Cloudflare adapter, since the site is
  built from committed JSON. `max-w-desktop` works off `--container-desktop`.
  Not yet promoted to RULES.md; promote if a second static site uses it.

### 2026-11-18

- **Word cloud in four faces** (RULES.md, featuring images): Basteleur, Work
  Sans, Le Murmure and Sligoil in rotation on the Chair-ness word slide.
- **Knockout quote on a photo** (RULES.md, featuring images): the Ono slide
  sets cream type straight on the photo, measured at the brightest 2% of
  pixels under it (3.16:1, AA large).
- **HTML decks fill the window** (RULES.md, "Presentations: featuring images
  in HTML decks"). No letterbox bars: the stage is the full viewport and type
  uses `--u: min(1cqw, 1.7778cqh)`. Checked at 4:3, 16:10 and 20:9 on the
  Chair-ness deck.
- **Hanging quotation marks** in HTML decks, done by hand (RULES.md, same
  section): the opening “ gets `margin-left: -0.42em`.

### 2026-11-17

- **Bjook moved to `~/Code/bjook`** (history kept with `git subtree split`;
  the commits before the rename to Bjook stay here) and split into
  `book.py`, `poems.py`, `paper.py` and `bjook.py`. The poetry book builds
  the same: PDF and booklet text compared equal by position, and the website
  byte for byte. Fonts whose files leave the italic flag off (Libre
  Franklin's OTFs) are now read as italic from the style name or slant, so
  an Italic file can't take the regular slot.
- **Newspapers in Bjook** (`kind = "paper"`, RULES.md "Bjook"). For the
  printnewspaper.com tabloid. Checked before building: WeasyPrint 69 writes
  `device-cmyk()` as DeviceCMYK, and embeds a CMYK JPEG as-is, rendering it
  correctly. First paper: Chair-ness, 8 pages, black and white.
- **Featuring images in HTML decks** (RULES.md, new section). From the Chair-ness
  Research Open Mic deck: unscrimmed images, opaque cards for text, multiply for
  object photos on paper, shared floor lines, museum labels, a tiled repeat
  slide. Contrast on the light ground: ink 13.73:1, gray-6 7.34:1, pink-5
  4.78:1 (large type and rules only).

### 2026-11-13

- **Slideshow WebP size fix** (`tools/slideshow/build_slideshow.py`):
  `image_size()` read extended-format WebP (VP8X) dimensions four bytes early,
  so it took the flags byte as the width. A 2500×3333 photo came out 45px wide,
  and the upscale cap (`--max-upscale` 2.5) then pinned it to 112.5px on screen.
  The offsets now skip the flags and reserved bytes. In chair-ness, two of four
  WebP files were affected (49880124, 49874854). All four now match `sips`.
  Plain VP8 and VP8L were already right. Any other archive built with this
  player needs a rebuild to pick it up.

### 2026-11-10

- **Bjook** (`tools/bjook/`, built as `chapbook` and renamed 2026-11-11: Bjorn + book, in the Bj family with Bjornpaedia and bjorn-voice, and not tied to one kind of book): poems as plain text → HTML →
  WeasyPrint → a reader's PDF, a saddle-stitch booklet imposed with pypdf,
  and a spread preview that reloads on save. Commands: `new`, `fetch` (are.na
  text blocks → one file per poem), `build [--snap]`, `watch`, `specimen`.
  Rules in RULES.md "Bjook". First book: `~/Code/a-poem-a-day`, 56 poems
  from the are.na channel, half letter, Gentium 10/15, 72 pages on 18 sheets.
  The idea came from looking at OSP's html2print (the page in the browser is
  the proof) and Romello Goodman's Crown (multiples of four, snapshots, a
  starter template); the engine stayed WeasyPrint over Crown's PrinceXML
  because it is free, installed and stamps nothing.
- 2026-11-11: `[type] title` in `book.toml` sets the title page's face on its
  own (falls back to `display`, then `text`). First use: Basteleur, from
  oblique. Its two cuts carry odd weights: `font-weight: 400` is Basteleur
  Bold, `300` is Moonlight. The sizes live in the book's `style.css`.
- 2026-11-11: `[book] closing` sets one line on the last page in the title
  face, above the colophon, so a book can open on one phrase and close on its
  answer (first use: "Nothing Is Happening" / "Attention Kept", two adjacent
  lines of one poem). Same change fixed the colophon, which had been sitting
  at the foot of the last poem's page instead of on a page of its own.
- 2026-11-11: `[type] folio` sets the page numbers' face (first use:
  Basteleur Bold at 8pt). Each family is now registered once under one CSS
  name and roles point at it through `--font-text`, `--font-display`,
  `--font-title`. `bjook watch` restarts itself when `bjook.py`
  changes: a watcher left running overnight had kept rebuilding with old
  code against the new stylesheet, which set the whole book in Times.
- 2026-11-11: page number and running head are `book.toml` settings.
  `[folio]`: font, size, position (`top|bottom`-`outside|inside|center`), and
  either `from_edge` (measured from the paper's edge, the way it gets
  specified out loud: "about 1in from the bottom") or `drop` (from the text
  block). `[head]`: `verso` and `recto` text with `{title}`, `{author}`,
  `{poem}`, same placement keys, off unless set. Open: whether a poetry book
  wants a running head at all (see RULES "Bjook").
- 2026-11-11: build-time typography widened from quotes to apostrophes
  (leading ones too) and ellipses; verified by reading the PDF's text back
  for any straight mark. Dashes untouched on purpose.
- 2026-11-11: `[continues]` prints a mark at the foot of any page a poem
  leaves unfinished (first use: "CONTINUES →" in Sligoil Micro 7pt caps,
  inside corner, one line under the text block). `[folio] weight` added
  (Basteleur Moonlight for the page numbers). Open: start two-page poems on a
  left page so they sit on one spread; in the first book 10 of 15 run-ons
  need a page turn.
- 2026-11-11: `[book] end_mark` prints a sign (first use: ‡) one line under
  each poem's last line, kept with the last stanza. It costs two lines, so a
  poem that just fit its page tips its last stanza onto the next one: two
  did in the first book.
- 2026-11-11: the first book's continues mark reduced to a bare → at text
  size. Finding: Sligoil's U+2192 is drawn as a chevron (reads as ">"), so a
  lone arrow is set in Gentium; check a font's arrow glyph before using it
  alone as a sign.
- 2026-11-11: dashes decided, reversing "untouched on purpose" above: house
  style is a spaced em dash, set at build (RULES.md, Bjook). All 42 dashes in
  the first book changed with no change in page count.
- 2026-11-11: `bjook.py` tidied with no change to the output (the built PDF's
  text and positions compared equal before and after). The page number,
  running head and continues mark now share one settings shape and one code
  path, so a fourth margin box is a few lines; the overflow report reads
  WeasyPrint's public page anchors instead of its private box tree; the
  legacy `[type] folio` setting is gone (use `[folio] font`).
- 2026-11-13: `bjook site` writes a book as a static website (front page
  with contents and colophon, a page per poem, the PDFs, a shelf page), for
  bjornmeansbook.com. First book: 43 pages and nine subset fonts in under
  1 MB, no JavaScript. Checked in screenshots at 390px and 1200px. Open: no
  favicon in the icon family yet; dark mode rests on the kit's tokens (the
  shelf was screenshotted in dark on 2026-11-13, the book's pages were not).
- 2026-11-13: the shelf rebuilt as a full-width bookshelf of to-scale
  typographic covers on pink boards, and every breakpoint removed from the
  site (RULES.md, Bjook). Tested with ten made-up books of different page
  sizes at 390px and 1400px. Open: the site title is the kit's system sans,
  bold, since the shelf belongs to no one book; search and sort, which the
  Sustainabilitist library has, wait until there are enough books to need
  them; a book can't yet supply a cover image in place of the drawn one.
- 2026-11-13: shelf boards changed from accent pink to dark brown planks,
  half again as thick, with a lighter top strip (RULES.md, Bjook). Two
  browns per mode through `light-dark()`, which works because kit.css sets
  `color-scheme` with its dark mode. `brown-5` is 4.40:1 on the White and
  4.36:1 on `brown-9`, so it serves as the top in light and the face in dark.
- 2026-11-13: the book site has its own output repo, `~/Code/bjornmeansbook`
  (private on GitHub), holding only what `bjook site --out ~/Code/bjornmeansbook`
  writes; each book publishes into it from its own folder, the way
  sentence-a-day publishes into bjornpaedia. Live at
  https://www.bjornmeansbook.com/ the same day, on Cloudflare Workers as
  static assets with no build step: Workers Builds deploys every push to
  `main` (deploy command `npx wrangler deploy`, preview command
  `npx wrangler versions upload`, no build command, no variables), set up by
  `wrangler.jsonc` and `.assetsignore` in that repo. The domain's DNS is on
  Cloudflare; www is the canonical address, added under the Worker's Domains
  & Routes. Open: the bare `bjornmeansbook.com` still returned 522 from
  outside on 2026-11-13 after a placeholder `AAAA 100::` (proxied) and a
  redirect rule were added, so the rule isn't matching; it should send
  `https://bjornmeansbook.com/*` to `https://www.bjornmeansbook.com/${1}`,
  301; and a `bjook publish` that builds, commits and pushes in one step.
- Open, all in the first book: the typeface (Gentium is a placeholder; the
  specimen sets eight candidates), margins and type size (defaults, not yet
  chosen), which of the alternate takes stay in, the title, and a cover. 18
  sheets is thick for saddle stitch and the booklet doesn't shingle for
  creep; past about 12 sheets either cut the selection, trim the fore-edge,
  or add creep correction to `impose()`. Typst or LaTeX (`verse`, `memoir`)
  stay the upgrade if WeasyPrint's typography runs out; neither is installed.
  The preview page has not been checked in a browser yet, only that it serves
  and reloads.

### 2026-11-09

- **Wjavelength: the system gets a website** (`site/`). "Colors are
  wavelengths of light." Pages: a spectrum grid of every scale, the palette
  with click-to-copy tokens, the step contrast cheat sheet plus a pair checker
  that shows each pair's dark twin, `RULES.md` rendered (local paths
  stripped; `NOTES.md` stays private), a `kit.css` download, and a voter. The
  voter shows random sets of ground, text and accent, each a mini trady
  poster, all passing AA (text and accent ≥4.5:1, the accent a real color at
  OKLCH chroma ≥0.07 and ≥30° of hue from a colored text), and asks yes or no.
  Contrast numbers show only after the vote. Results rank sets by the Wilson
  lower bound and tally by ground scale, accent scale, and light vs dark
  ground. In the spirit of MrMrs's Randoma11y (cited under Contrast): readable
  is the floor; the vote asks what's good. SvelteKit 3 on Cloudflare Workers
  with D1; it reads `kit.css` and `RULES.md` at build, so the root stays a plain
  file with no build step. Plain kit.css, no Tailwind: the site is the
  kit's own demo. Live at https://wjavelength.wjerk.shop/ (2026-11-09):
  Worker `wjavelength` and D1 database `wjavelength` on the OOKB Cloudflare
  account, custom domain attached by `wrangler deploy`.
  SvelteKit 3 notes, for next time: config lives in `vite.config.ts`
  (`sveltekit({ adapter })`), the lib alias is `#lib/` and needs the file
  extension (`#lib/palette.ts`), and Cloudflare bindings come from
  `import { env } from 'cloudflare:workers'`, not `platform.env`.
- **Open: should votes feed back into the kit?** Once a set has enough votes,
  the best could become named kits (like trady's 13) or a documented set of
  approved trios in RULES.md.
- **Viewer settings are a standing rule now.** New RULES.md section "Viewer
  settings: theirs to set, always honored": text size and zoom, reduced
  motion, increased contrast, forced colors, and dark mode (one way: honor
  dark, treat light as no preference). `kit.css` gained a `prefers-contrast:
  more` block that makes the muted and subtle text tiers full text color, in
  both modes. `scripts/contrast.py` skips that block so its audit still reads
  the default palette (verified: output unchanged). toreallyappreciatedesignyou
  narrows its kit draw to AAA kits under increased contrast and re-picks live
  when either setting changes. Copied into that project; `sync.py --all` will
  update the other seven copies (di200-fieldnotes, fridgechef,
  taste-translator, wjall, wjeather, wjord, wjorth). It also flagged two stale
  brown values pasted into the DI200 systems-thinking deck.
- **Contrast by step, measured.** Every pair in the kit (177 colors, 15,576
  pairs: 3,385 AAA, 1,796 more AA) shows the shared lightness grid makes the
  step numbers decide contrast whatever the hues. Worst case over all hue
  combinations: steps 0–1 against 7–9, and 2–3 against 8–9, are AAA; 0–1
  against 6, 2–3 against 7, and 4 against 8–9 are AA. Step-7 grounds of every
  hue carry their own step 0 at 10.7–11.9:1 and `pink-2` at 6.8–7.3:1, which
  is why the decks' per-section dark grounds and this site's dark kits agree.
  Not yet written into RULES.md.

- **toreallyappreciatedesignyou: a new color kit on every ending.** The 2009
  Blauvelt-workshop "poster" (`~/Code/toreallyappreciatedesignyou`, sibling of
  oblique) dropped jQuery, Bootstrap, Google Fonts and a dead Universal
  Analytics tag, and links a plain copy of `kit.css`. A first pass on the kit
  defaults (cream ground, oblique's double frame) read as "too much cream". The
  rebuild brings back what the Drupal original did: load a different color kit
  each time. That's 13 kits, each just ground / ink / ending color, mapped onto
  `--color-bg`, `--color-text` and `--color-accent` so links, focus and rules follow.
  Every ink and every ending clears 4.5:1 on its ground (lowest: pink-8 ending on
  `--wjerk-purple`, 5.44; Black ink on `pink-4` was 4.67 and on `--wjerk-orange` 4.12, so
  orange didn't make it). Pink is the ending on light grounds (`pink-5`–`8`) and
  on most dark ones; on pink or red grounds the ending goes `yellow-0`. No frame,
  solid ground, system sans for now, headline up to 104/108px (on the 6px grid,
  off the token scale), dropping a size for endings over 70 characters. Dark mode
  is handled by the kit picker, not the kit's dark block: if the system asks for
  dark, only the four dark grounds are in the draw. Icon: the family frame, a
  `yellow-1` fill and an ellipsis as the mark, so it needs no font.
- **Recipe: one line that fills its column exactly, in any font.** Same project:
  "To really appreciate design you" spans the column edge to edge. CSS:
  `container-type: inline-size` on the parent, then on the line `white-space:
  nowrap; width: max-content; font-size: calc(100cqi / var(--lead-em, 13.6))`,
  where `--lead-em` is the line's width in ems (13.32 in the Mac system font,
  13.6 for slack). After `document.fonts.ready`, a script measures width ÷
  font-size and sets the real `--lead-em` (+1%). The ratio depends only on the
  font, so it never needs redoing on resize, and swapping typefaces re-fits by
  itself. Plain `vw` can't do this, because system fonts differ in width by
  platform. The size is off the 6px grid by nature; the lines under it stay on it.
  **Tried and dropped here, same day:** the fitted line came out bigger than
  the line below it on desktop and much smaller on phones, and the mismatch
  read as a mistake. The site went back to one size and leading for the whole
  headline. The recipe holds where a line should fill the width and stand
  alone, like a masthead, not where it runs on into more text.
- **Open: is "a new kit every load" a pattern?** It's the opposite of the one-ground
  default, but it's still one accent family with computed pairs. If a second
  project wants it, the kit list and the picker belong here.
- **Testing tip:** headless Chrome won't lay out narrower than 500px, even with
  `--window-size=390,…`. Screenshot phone widths through a 390px `<iframe>`
  instead.

### 2026-11-07

- **Wjaffle: the dock is the buttons.** The bottom strip no longer holds
  bordered buttons on a gray ground; its buttons fill it edge to edge, split
  by 1px ink rules: one full-width pink "Photograph your fridge" on the first screen,
  then halves ("Another shelf" | pink "Find recipes"), with the tab row
  full width below. The bottom row's color runs into the phone's
  home-indicator area. The oblique-gray dock (`--color-dock`) is gone, so the
  "accent on mid-gray gets an ink border" question below no longer comes from
  Wjaffle; nothing else raised it. Pink cell against the ground: 4.78:1
  light, 8.80:1 dark.

### 2026-11-06

- **Wjaffle: three views on a bottom tab bar** (Fridge · Recipes · List),
  replacing one long scroll. The tabs sit in the dock under that view's
  actions: three joined square cells with an ink border, the selected one
  inverted and bold, with a mono count beside each label. It follows the WAI-ARIA tabs pattern:
  arrow keys, Home and End, and only the selected tab in the Tab order.
  Photos fold to one "Photos 3 · Show" row inside Fridge. Found while
  building it: the accent focus ring fails 3:1 on the inverted cell, so that
  cell's ring is the ground color (13.7:1 light, 18.8:1 dark). Added to the
  focus rule in RULES.md.
- **Wjaffle: pink button on the oblique gray.** The bottom action strip is
  now `--wjerk-med-gray` (oblique's ground), in light and dark. Pink on that
  gray is 1.34:1 (`pink-5`) and 1.63:1 (`pink-3`, dark), so the button edge
  dissolves. Fix: the accent button keeps its fill but takes an ink border
  (`--color-text`: 3.86:1 light, 3.49:1 dark, clears 3:1 non-text). Label
  contrast is unaffected (it sits on the pink). Open question: whether
  "accent on a mid-gray ground always gets an ink border" belongs in RULES.md
  as a general rule; oblique itself uses pink on that gray decoratively only.
- **Wjaffle: recipe results became bordered cards,** one per dish, 12px
  apart, photo flush left behind a 1px rule, square corners (a card framing
  layout is chrome, so no radius), press inverts. No fill or tint: "Kind
  tints" say your own results stay on the ground. Grouped as "Ready to make"
  vs. "Need a few things", the group is written as a label, not a color.
- **Wjaffle (`~/Code/fridgechef`, formerly FridgeChef/mise) moved onto the
  kit.** Its `app/palette.css` was an old pasted copy of the scales, with no
  `--wjerk-*` tokens, semantic layer or dark mode; replaced with a verbatim
  `kit.css` and the Tailwind 4 mapping (first time in a Next.js app). Tailwind
  `stone-*` grays out: `stone-400` labels were 2.5:1 on white and are now
  `--color-text-muted` (7.34:1). Pink is the one primary action (Add photos /
  Take stock, `--color-bg` on `--color-accent`, 4.78:1; 8.80:1 dark). While
  scanning, that button turns into a bordered `--color-bg` button instead of
  the kit's 0.4-opacity disabled state, because its label is the progress
  message and has to stay readable. The bottom action bar takes the 2px top
  rule. Ingredients are pills. Recipe rows underline on hover instead of
  filling. Focus fixes: the input no longer suppresses its outline, and the
  file-picker labels draw the ring with `has-focus-visible:`, since the real
  input is `opacity: 0` and its own outline is invisible. Newsreader stays as
  `--font-display`; Geist dropped for the kit's system sans. Project token
  `--color-well` (`white-3` / `brown-8`) for placeholders and empty tiles,
  never behind text.
  New family icon (goldenrod-1 fill, italic Newsreader W); see RULES.md
  "Icons". Next.js notes added to RULES.md "Using the kit with Tailwind (v4)".

### 2026-11-05
- RULES.md "Slideshows / unattended players": added a live are.na channel as
  the deck (CORS-open API, `position_desc` order, the text-over-next-image
  pairing rule) and the space-key split (advance in a talk, pause on a
  timer). From `~/Code/wjall`, started this day.

### 2026-11-03

- **Wjord's GitHub Pages site moved onto the kit** (`~/Code/wjord/docs/`).
  It had its own palette (InDesign frame-edge blue on white, light-gray rules)
  and loaded Bricolage Grotesque and IBM Plex Mono from Google Fonts. It now
  links a copied `kit.css`, takes all colors from the semantic tokens (dark
  mode from the kit, its own dark block deleted), puts sizes on the
  baseline-grid rungs and uses the 40/55rem breakpoints. Both faces are
  self-hosted (OFL); Plex Mono came from wjeather's `static/fonts`. The footer
  links this repo. Bricolage Grotesque added to the roster in RULES.md.
- **Finding: `pink-5` as small text fails on cream tints.** 4.29:1 on `white-3`,
  4.11:1 on `white-4`. The tints-behind-text budget had only checked pink as a
  *line* (≥3:1). The site dropped its tinted wells and frames panes with rules
  instead, so pink style-name labels sit on the ground (4.78:1). Recorded in
  RULES.md "Color: tints behind text".

### 2026-11-02

- **Projection: a student asked for dark slides.** At the DI200 systems-thinking rehearsal, a student said dark-on-light is hard to read when projected, so the deck went fully dark: one -7 ground per section (brown, purple, cornflower, green, goldenrod, blue), -0 text (≥11.6:1), -2 muted (≥8.5:1), pink-2 accent (≥6.8:1). The -8 steps all look the same on a projector, so -7 is the darkest step that still reads as a color. Image scrims use the section's own ground at 0.85 (worst case, a white photo: text ≥7.25, muted ≥5.37). This is evidence on the open "deck color vs kit color" question: for projection, dark grounds with the pink accent, picked per section.

- **DI200 systems-thinking deck** (`lectureScripts/lecture-systems-thinking/`):
  built on the wk5 deck's chrome and tokens. Added a third ground, `s-paper`
  (`gray-0` / `brown-8` / `gray-7` / `pink-6` — 16.94 / 11.87 / 7.26, all AAA,
  checked with `contrast.py`), for definitions and diagram slides, following
  "a plain diagram slide reads as a deliberate reset." Note `pink-6` on `gray-0`
  is 7.26 since the 2026-09-11 pink rebuild; wk1's header comment still says
  7.39. Two new layouts logged as open under the archetype-set question.
- **Handout sheets via `print/md2pdf.sh`**: the default `print.css` (28mm side
  margins, ruled `h2`, nowrap first column) is sized for syllabi. One-page
  worksheets needed an inline override: 13–16mm margins, smaller unruled `h2`,
  `table-layout: fixed`, first column allowed to wrap. Open: should
  `print/` ship a `worksheet.css` variant?

### 2026-10-30

- **Slideshow caption filter** (`tools/slideshow/build_slideshow.py`): titles
  with an image extension *anywhere* are now rejected, not only when it ends the
  title. Browser-tab titles like “74B01.jpg (850×453)” and “…_n.jpg 1,200×800
  pixels” had been projecting as captions. In chair-ness, 10 captions went blank
  and none of the others changed. Commons file-page titles (“File:X.jpg - Wikimedia
  Commons”) are cut down to X, the same way the Unsplash tail is.

### 2026-10-29

- **Placeholder contrast rule** added to RULES.md “Contrast”: browser-default placeholder gray is 4.35:1 on `white-0` (fails AA), so set it to ink at 70% (5.33:1).
- **Index table pattern**, first built in a.wjerk.shop’s works.html, after romellogoodman.com/software.
  - **Columns and layout:** one row per project (Year · Title · Kind · About · Links), 1px rules between rows and nothing else. It runs full width, left-aligned with the h1, up to 90rem. Below 55rem each row stacks into a block: year and kind on one small-caps line, then title, about and links.
  - **Scripts:** the whole table is rendered in HTML, newest first, so it works with scripts off. List.js 2.3.1 (the copy bjornpaedia vendors) adds a search box, which stays `hidden` until it loads. It also turns the sortable column headers into buttons. The current column carries `aria-sort` and is shown bold with a solid underline and an arrow (`content: " ↓" / ""`, so the arrow isn't read twice). The other headers get a dotted underline.
  - **Links column:** only short small-caps labels (“GET IT →”). The full description goes in `aria-label`/`title`, which starts with the visible text, per WCAG 2.5.3.
  - **Colors:** no pink fills; pink stays the focus ring. Credits are ink at 70% (5.33:1).
  - **Next:** a candidate for kit.css if a second index page needs it.

### 2026-10-26

- **Retired DASHBOARD-SPEC.md** (2026-09-02). Re-audited its twelve
  findings against the projects. Fixed since: dark mode (shipped today);
  blue as the accent (a.wjerk.shop has kit tokens now; bjornpaedia restyled
  to the kit, its links deliberately `cornflower-6`); onething's three
  sources of truth (`palette.css` gone) and its dead Mac-chrome shadows;
  bjornpaedia unstyled; the RULES.md merge markers. Still open, moved to
  "Projects off the system": oblique's focus ring (1.00:1), oblique's other
  outliers, onething's px, chair-ness's literals. Its design guidance was a
  pasted copy of `kit.css` and RULES.md, already drifting; the two pieces
  RULES.md lacked moved in (surface tokens start equal to the ground; light
  mode has two text tiers, not three).

- **Dark mode ships in `kit.css`.** It's the RULES.md mapping, plus
  `--color-accent-subtle` → `pink-8` (text on it 15.37:1). It follows the
  system setting, and `data-theme` overrides it either way; `:where()` keeps
  project overrides winning. Every dark pair is AAA. `contrast.py` reads the
  block instead of keeping a copy, and now also checks text on its panels
  (accent-subtle, the four status panels). `showcase.html` computes its
  badges live: the hand-typed ones would have been wrong in dark mode.
  Rendered `showcase.html` forced dark to check the page itself; nothing was
  left in a light color.

- **README cut to a front door.** What the repo is, how to use it, what's
  in it. The reading list moved into RULES.md beside the rules it backs up
  (Bringhurst, Lupton, Tim Brown under the baseline grid; Dalton, the A11y
  Project, Jxnblk and MrMrs under contrast), keeping the color-tool links
  that informed the system and dropping the rest (duplicates, and general
  utilities like flexbox and named-color lists). The legacy LESS palette
  moved to "Color: the original Wjerk palette". The link to the 2016
  `color-documentation` repo is gone: this repo replaces it.

- **Pasted copies of the palette had drifted; `scripts/drift.py` now finds
  them.** No project reads `kit.css` live, so every copy goes stale when the
  kit changes. The 2026-09-11 rebuild (pink, purple, ground and text) had not
  reached README.md (a full copy of the old scale headed "Source of truth"),
  `DASHBOARD-SPEC.md`, `print/print.css` or the commons contact sheet: 48
  stale values in all. All fixed; README now points at `kit.css` instead of
  carrying a copy. `drift.py <path>` checks other projects too.
- **All projects clean; `drift.py --fix` added.** The last 41 old-pink copies
  (lectureScripts, syllabiBuilder, vinylCutter) are rewritten, each in its own
  notation. Checked first, old vs new, on every ground they sit on: all hold
  their AA/AAA level, and no ratio moves more than 0.15 (pink-5 on `gray-0`
  4.87 → 4.73, still AA). `sync.py --all` now reports no drift anywhere, so a
  drift report from here on means something changed.
- **`scripts/sync.py` re-copies the kit into projects.** Finds each
  project's `kit.css`, overwrites it only if it matches a committed version of
  this one (a copy with local edits is skipped and reported), then runs
  `drift.py`. First dry run: di200-fieldnotes, taste-translator, wjeather and
  wjorth were one change behind (no `--wjerk-*` originals). Pasted fragments
  still on the old hot pink, which sync can't fix: lectureScripts (book.css
  and the di200 decks), syllabiBuilder (GD420 deck, faculty handbook),
  vinylCutter `app.css`.
- **Deleted `palette-1.html`, `palette-2.html` and `palette-docs.html`**
  (closes "Consolidate the palette HTML files"). Three July drafts of one page,
  linked from nowhere, carrying the pre-rebuild palette and a 3.34:1 muted
  gray; `palette-docs.html` was still shipping in the claude.ai skill bundle.
  `showcase.html` links `kit.css` and covers all of it live.
- **`print/` runs end to end** (closes the open question). Built a test PDF
  through `md2pdf.sh` with `-x`; it works. It left two temp files per run,
  now fixed (one temp dir, removed on exit). It also needs `pdfinfo`, now
  listed.

- **Section labels dark, card footers quiet** (bjornpaedia homepage). The
  section bands went from `surface-muted` to `surface-dark` with cream text
  (7.34:1), and the Start here card footers went from dark slabs to a rule on
  the card's own cream. The labels now carry the hierarchy; the footers stop
  competing with the card titles. Pink text on the muted band was 4.11:1, so
  footer links hover by inverting (accent fill), as the cards do.
- **Line up parts inside cards with subgrid, not a fixed height.** Flexbox
  already gives cards in a row equal heights, but not the parts inside them:
  footers of one, two or three lines put their top rules at different heights,
  and a min-height in lines broke at narrower widths. A 12-column grid with
  each card a two-row subgrid shares one footer row per row of cards.
- **The kind tints as an abstract picture of an archive.** bjornpaedia's
  homepage now lists all 2,083 pages as touching tiles, each tinted by kind
  (about 44% colored). Sorted by title, the timestamped daily entries come
  first as a long cream run, then the collection scatters through A–Z. The
  Collected doors act as the key. Block count per row follows width
  (`flex: 1 1 calc(10rem + gutter*2)`), not a breakpoint.

### 2026-10-23

- **Kind tints for cards** (sentence-a-day TiddlyWiki river; RULES.md
  "Color: tints behind text"). Step 2 is the faintest step that separates
  from the cream ground; about five step-2 hues stay distinct (≥7.1 OKLab
  apart); pink is out because the accent fails on `pink-2` (2.76:1). Three
  in use: `yellow-2` words, `cornflower-2` things, `orange-2` people, each
  with a step-7 label. Your own writing stays on the ground. Local wiki only,
  not the static site. Not yet looked at on screen; check the river before
  treating the pairing as settled.
- **Dashed edge for raw material; tinted collection doors.** Same day: raw
  notes and scraps get a dashed card edge (second channel, not a fourth tint),
  and bjornpaedia's homepage doors are reordered so the collection (Definitions,
  Quotes, Sources, People) is the last row, tinted with the river colors.
- **Definitions get `gray-2`, apart from quotes.** Purple was the first pick
  but sat 5.1 from the Sources blue; gray keeps all four tints ≥7.1 apart.
  That uses up the step-2 tints that stay distinct.
- **Objects share the Sources blue.** A new kind (specific made things:
  chairs, packaging) went into the existing "thing" tint with its own label,
  not a fifth tint. Homepage doors split into two lists, your writing 3×3
  and a "Collected" row of five.

### 2026-10-19

- **Wjerk Med Gray as a ground: what survives on it** (onething, measured
  on #858479). Ink: `brown-9` 5.39:1, `brown-8` 4.81 — `wjerk-black` is only
  3.86, so it fails as small text here. No muted tone passes (`gray-6`
  2.07), so quiet text on the gray is quiet by size/italics, not color.
  `pink-5` is 1.34:1 — **a pink focus ring is invisible on this ground**;
  onething uses a `brown-9` ring instead (5.39 on gray, ~19 on `yellow-0`).
  Light type (`white-0`) and `yellow-0` both sit at ~3.5:1 — fine for fills
  and large type, not small text. Open question for RULES.md: the
  "accent is the focus ring" rule needs a ground-dependent exception.
- **Shadows softened from banned to last resort** (RULES.md "Structure: rules,
  not chrome", SKILL.md, DASHBOARD-SPEC.md). Drop shadows aren't forbidden;
  they just shouldn't be the first way to make things stand apart. Border,
  ground change, whitespace or offset outline first. oblique's strategy-card
  shadow no longer counts as a violation.
- **The whole original Wjerk palette is tokens now** (`--wjerk-*` in kit.css,
  a swatch grid in showcase.html, note in RULES.md). Only White and Black had
  been kept exactly; the rest existed only as a table mapping each to its
  nearest ramp step. Several sit between steps (Med Gray between `gray-4`/`-5`,
  ΔE 5.2 from anything) — and Med Gray is the main gray of years of work, so
  "nearest step" was quietly losing it. Ramps unchanged; the originals sit
  beside them. Values are the Figma styles; the legacy LESS ones (now in RULES.md)
  are a unit or so off (Med Gray) or brighter (Pink).
  Open question: should the ramps be re-anchored so each original *is* a step?
  It would break equal lightness per step across hues, which is what makes
  "step 6 passes on the ground" true for every hue at once.
- **Card-stack depth by ground step** (onething). Front card `yellow-0`, cards
  underneath `yellow-1`…`yellow-4`, one step per card back — oblique's card
  color as a family. Tried the `white` scale first: `white-2`→`white-9`
  spans only 1.31:1, invisible on a 3px offset sliver. Yellow reaches 2.5:1
  by `yellow-4`. Capped there: ink border on `yellow-5` falls to 3.18:1.
  Skip tabs step by *tab*, not by card, counted from the back: the
  farthest-back tab is `brown-9`, each tab in front of it a step lighter,
  floored at `brown-6` (white-0 label still 7.34:1). Untabbed cards don't
  use up a step.
  Open question: `yellow-0` is also `--color-warning-bg` — fine while the
  card is the only yellow on screen, worth a look if warnings show up.

### 2026-10-16

- **Canvas vs. card ground** (RULES.md "Data on screen"). taste-translator's
  map moved to `white-4` with cards and chrome on `white-0`; dark mode lifts
  cards to `brown-8` on the `brown-9` canvas. Chosen by eye from a
  `white-0`/`2`/`4`/`6`/`8` contact sheet, every step contrast-checked first.

### 2026-10-15

- **taste-translator joined the kit.** A SvelteKit + Tailwind 4 app that maps
  your taste as a node graph; it was a dark "starfield" with purple/blue/pink
  glass panels, Skeleton's Cerberus theme, and Inter + Fraunces from Google
  Fonts. Now: `kit.css` copied in verbatim and mapped into Tailwind per
  RULES.md, the measured dark mapping under `prefers-color-scheme`, Skeleton
  removed, Inter dropped for the system stack, Fraunces self-hosted through
  Fontsource. All blur, glow, gradient and shadow gone; panels and buttons
  square and ruled, pressed/selected states inverted, pink kept for loved
  things, focus rings and the one primary action. New in RULES.md: network-
  graph edge encoding and rule-carried node states ("Data on screen"), the
  kit-class collision and Fontsource notes (Tailwind section), Fraunces on the
  roster. Project tokens: `--color-tint` (`white-4` / `brown-8`),
  `--color-edge*`, `--color-core-bg`, each with its ratio in the project CSS.
  A11y in the same pass: the "Show Exiled" switch was a `display: none`
  checkbox (unreachable by keyboard) — now a real input under the track;
  the seed input's suppressed focus ring restored; sub-12px text raised to
  the scale; disliked cards no longer faded below AA.
  Later the same day: the app icon (custom rose fill, see RULES.md "Icons"),
  an on-demand key copied from wjeather, a canvas dot grid, and tap/keyboard
  selection so nothing is hover-only (RULES.md "Contrast" and "Data on
  screen"). A review pass also fixed two older bugs: ratings were never
  saved (auto-save only watched node counts), and Reset didn't clear storage.
  Light/dark toggle deliberately skipped, since the system setting is enough here.
  A mono face (IBM Plex Mono, Sligoil Micro) was considered and declined:
  the only live numbers are the zoom % and rating counts, and `tnum` on the
  system stack already keeps their width steady. Two faces were enough.

### 2026-10-08

- **Wjorth: saved theme applied before first paint** (RULES.md "Dark mode").
  The toggle used to set `data-theme` after hydration, so a saved dark choice
  on a light system flashed light on every full load. Now an inline script in
  `app.html` sets it. No colors or tokens changed. Same pass made the
  transaction table's sort headers real buttons with `aria-sort`, and gave
  the unlabeled filters and per-row selects `aria-label`s. **Open:** wjorth's
  dark tokens are still written out twice (the media-query block and the
  `[data-theme='dark']` block), which can drift.

- **Bjornpaedia homepage: doors in place of the full index** (RULES.md
  "Using the kit in a TiddlyWiki static site"). Reuses the nav's
  divider-grid; no new colors or tokens. Checked in headless Chrome at 390px
  (no horizontal overflow) and 1280px, and the search/show-all behavior
  tested by script. Not yet seen by Kristian in a real browser, not
  published. **Open:** about 840 of 1,900 pages carry none of the twelve door
  tags, and 86 untagged pages have nothing linking to them, so they are
  reachable only through search or the full list.

- **Bjornpaedia: stock green snapped to `green-4`.** Closes the open question
  from 2026-10-06. `tiddler-controls-foreground-selected` is now `#89A271`
  (was `#8ca573`, three units off). On ink 5.18:1, on cornflower 2.78:1, on
  the White 2.65:1 — the same pairs pass and fail as before, so the CSS
  overrides stay.

### 2026-10-07

- **Image ledger on a.wjerk.shop** (RULES.md "Images", "Weight, shown").
  `images.html` lists all 84 image files by size (10.58 MB), filled in by
  `image-index.js` at build time, linked from both footers. Reuses the
  case-study table styles; three small CSS rules added, no new colors. First
  run found 17 files (2.96 MB) that ship but no page loads — mostly the
  photos the dithered tiles were made from — and 10 images hotlinked from
  Flickr and mica.edu that the page-weight numbers can't see. **Not yet
  checked in a browser** at phone or desktop width. The idea came from
  Hannah Gmeiner's permacomputing thesis site, which prints a file size
  beside every image.
  Follow-up the same day: all 10 hotlinked images are now self-hosted (two
  already had identical local copies sitting unused). Hotlinks 0, unused
  files 15 (2.71 MB), 93 images, 11.87 MB. The stated site weight rose from
  9.29 MB to 10.77 MB with no change in what a visitor downloads — the old
  number was under-reporting. A ledger makes the number go up before it
  goes down.

- **onething: pile, stamp, tabs, sticker** (RULES.md "Typography: rotation as
  an accent", "Motion"). Two tilt sizes now written down — 7–12deg for the
  one loud accent, 1.5–4deg per card for a pile. Stickers named as floating
  content that may leave the rectangle. Done is pink, skipped is ink: a
  second state gets shape and side, not a second hue. Measured: `white-0` on
  `pink-5` 4.78:1 (stamp, sticker, tally marks), `white-0` on ink 13.73:1
  (tab); ink outline on `pink-5` is 2.87:1 and so only decorative.
  **Open question:** `.tilt` in `kit.css` covers the accent size only —
  whether the pile tilt deserves a utility waits on a second project using it.

### 2026-10-06

- **Bjornpaedia toolbar icon states** (RULES.md "Using the kit in a
  TiddlyWiki static site", "One palette entry, several backgrounds"). Hover
  on the page and tiddler controls is now `pink-5`; selected on the ground is
  `pink-6`; the editor toolbar keeps its green on ink, with the selected and
  hovered icon colors corrected. All pairs measured, lowest is 4.78:1.
  **Open question:** the green (`#8ca573`) is a leftover from the stock
  ContrastLight palette, not a kit color. It sits within a few units of
  `--green-4` (`#89A271`, 5.18:1 on ink). Kristian likes how it looks; not
  yet decided whether to snap it to `green-4` or whether green belongs in
  this wiki's interaction colors at all, given pink does interaction.

### 2026-10-05

- **App navigation pattern** (RULES.md "Navigation: one bar, grouped, a
  second row for the group"). Wjorth `app/` swapped per-page button rows for
  a site bar (Month · Budget · Debt · Insights) plus a second row inside
  groups with several pages (Budget: Budget/Foundations; Debt:
  Payoff/Steps/Gap/Call prep). Active state is weight + a 3px ink underline,
  not color. Ink on ground measured 13.73:1. Checked in light mode at 390px
  and 1000px; **not yet checked visually in dark mode** (same tokens, so
  contrast should carry, but the underline hasn't been seen there).
- **Stat-tile amounts now fit their card** (RULES.md "Data on screen"). The
  Wjerk dashboard's KPI amounts (`$67,181.73`, 22px mono) overflowed their
  cards at 390px: about 115px of room, 132px of number. Two causes, two
  fixes: the amount scales to its card instead of the viewport (a size
  container plus `clamp(0.75rem, 13cqi, var(--text-lg))`), and the four-up
  row now starts at the 55rem breakpoint, not 40rem, because four cards at
  640px were narrower than two at 390px. Checked at 360, 390, 700 and 1100px,
  and with a $201,545.19 total at 360px. Other pages' big numbers (Call
  prep, Month close-out, Payoff) use whole dollars in wider layouts and
  weren't audited.

### 2026-10-04

- **Shadow exception recorded.** a.wjerk.shop's homepage has one deliberate
  `box-shadow` (faint, on the tilted poster image over the MICA tile). It's
  content-on-content, not chrome, so it fits the existing scope of the
  structure rule; RULES.md now names it as a standing case.
- **bjornpaedia moved onto the kit palette** (TiddlyWiki static site; recipe
  in RULES.md "Using the kit in a TiddlyWiki static site"). Palette tiddler +
  `Wjerk Tokens` stylesheet; links go from default blue to `cornflower-6` (accent stays pink; missing links are pink-6 on a pink-0 tint), ground to
  `--wjerk-white`, nav hover from `blue` to the pink fill a.wjerk.shop uses, nav
  dividers rebuilt with the `gap` pattern. Contrast measured: ink on White
  13.73, `pink-5` links 4.78, `pink-6` hover 7.33, ink on `white-4` bands
  11.81, ink on `pink-0` pill 10.44. **Still open for bjornpaedia:** not yet
  checked in dark mode; the sticky tiddler title (`.tc-title`) is inert as
  built; the homepage intro and entry list use three different side insets;
  the word-count pill's overhang clips off-screen below ~40rem.

### 2026-10-02

- **Compact button size** (`.btn.btn-sm`, `.field`'s 0.375rem/0.75rem padding, about 32px tall) added in Wjorth for secondary actions in dense forms, where kit `.btn` (0.875rem/1.75rem) took over the page. Same square bordered look; meets WCAG 2.2's 24px minimum target. Candidate for kit.css if a second project needs it.
- **Progress bar pattern** added to RULES.md “Data on screen”, from Wjorth's
  Baby Steps page: a square, 1px-bordered track with a flat `--color-data-primary`
  fill, and the number always in words beside it. Measured: pink-5 on white-0
  4.78:1; the dark-mode swap to pink-3 on brown-9 is 8.80:1 (pink-5 there
  would be 4.01:1, still over the 3:1 non-text bar).

### 2026-09-27

- **Fluid type allowed as an exception to the baseline grid** (RULES.md
  “Typography: baseline grid, not a ratio scale”). a.wjerk.shop swapped
  four per-breakpoint font-size stacks for one `clamp()` each, removing
  seven media-query overrides. Endpoints stay in rem; the sizes in between
  are knowingly off-grid.
- **a.wjerk.shop migrated to the kit palette (2026-09-27).** Previously used
  browser-default `blue`/`black`/`white`. Now: `--wjerk-white` (white-0
  #F8FAE7) as the page ground, `--wjerk-black` (black-9 #2D2826) for text,
  `--pink-5` for hover/focus accent fill and focus ring, `--cornflower-6`
  for inline running-text link color (7.38:1 on white-0). Self-contained
  `:root` block in style.css with inline rgb() values — no `@import` of
  kit.css. Pattern to follow for other Wjerk/OOKB static sites.
- **Gap-drawn divider grids** added to RULES.md “Structure: rules, not
  chrome” — replaced ~25 lines of border-borrowing in a.wjerk.shop's nav.
- **Focus on edge-to-edge block links**: inset ring, shared hover fill,
  text-colored ring on accent fill (RULES.md “Contrast”). Came from finding
  the homepage card links' ring clipped by `overflow: hidden`.

### 2026-09-26

- **Slideshow type rotation: 6 families → 33.** Two rules came with it
  (RULES.md "Slideshows / unattended players"): display faces only take
  quotes under 80 characters, and a family with several weights keeps one
  slot and steps to its next weight, width or axis value each time.
  - Velvetyne, from `~/Code/libreFontLibrary`, converted whole (most carry a
    Reserved Font Name): Feroniapi, Anthony, Le Murmure, Compagnon, Combat,
    Terminal Grotesque, and ten Degheest faces (Director, FT88
    Regular/Serif/School/Gothique/Expanded, Louise, Latitude, Equateur,
    Abordage).
  - Google Fonts, Latin subsets from the API: Spectral (all 7 statics),
    Overpass, Newsreader, Atkinson Hyperlegible Next, BioRhyme (weight and
    width axes, so BioRhyme Expanded is the same file), Climate Crisis
    (steps its YEAR axis 1979 → 2050), Fruktur, Oi, Yatra One, Young Serif.
    Astloch has an RFN, so it's the full upstream file instead.
  - **Velvelyne** was requested but is CUTE-licensed, not OFL (same
    category as PicNic). Left out by choice, not pending.
  - Open: Overpass 100 and the 200 weights are hairline at quote
    size and may wash out on a projector. Combat has no curly double
    quotes (the browser falls back for those two glyphs).
- **Every quote credits its typeface.** Small "Type: …" line: face and
  weight/axis shown, designer, SIL OFL, linked to the download page on the
  deck. See RULES.md "Slideshows / unattended players". Also made the deck's
  off-screen slides `inert`, so a link on a hidden neighbor can't take focus.
- **Caption filter catches tab-count prefixes.** "(3) Instagram" was
  projected as a caption; the junk-title pattern now allows a leading
  "(N) ".
- **Two new "Data on screen" bullets: curve the mapping toward the
  everyday range, and let one value take two channels.** In wjeather, the
  wind hatch's line spacing barely moved between 6 and 20 km/h (typical
  days), so it read as constant. A square-root mapping fixed that, and
  line opacity now changes too (0.25→0.4) from the same curve. See
  RULES.md "Data on screen". Open question: whether the √ default should
  become a small shared helper if a second project maps skewed data
  (rain intensity in wjeather is the likely next case).

### 2026-09-24

- **Ledger row tints: zebra stripe and attention row.** Wjorth's
  transaction table got a `white-4` stripe (`brown-8` dark) as a new app
  token, `--color-row-alt`, and uncategorized rows the existing
  `--color-accent-subtle` plus a 3px accent rule on the first cell.
  Contrast and OKLab distance measured for every text color on both tints,
  light and dark. See RULES.md "Color: tints behind text", "Ledger rows".
  `--color-row-alt` lives in the project for now; promote it to `kit.css`
  if a second project needs striped tables.

### 2026-09-20

- **New "Data on screen" bullet: numeric readouts get their own type
  texture.** wjeather added a humidity percentage under the hero
  temperature, set in self-hosted IBM Plex Mono (OFL) rather than
  `--font-sans` — mirrors the texture-as-a-channel idea already in that
  section, now applied to type, plus fixed-width digits so the number
  doesn't jitter the layout as it updates. See RULES.md "Data on screen".
  Colored with the existing `--color-text-muted`, already contrast-checked
  against every sky band; no new token.

### 2026-09-19

- **New RULES.md principle: data portability, plain text as the canonical
  form.** Written while building Wjorth (a budgeting dashboard rebuilt as
  SvelteKit + Tailwind + this kit). Prefer Markdown/JSON/CSV as a project's
  durable data representation over an app-specific opaque store, so it
  stays reusable as needs change. Wjorth's own `state.json`-on-disk (instead
  of browser `localStorage`) is the first concrete instance — see RULES.md
  "Data portability: plain text as the canonical form."
- Wjorth also surfaced the `green-5`-for-data-ink question and a pointer to
  older sibling projects worth revisiting — both logged above under "Open
  questions / next steps."

### 2026-09-16

- **`kit.css` now restores the `hidden` attribute**, closing the open question
  raised 2026-09-11. `[hidden]:not([hidden='until-found']) { display: none
  !important; }` in the base reset, and the rule is written up in RULES.md
  "The `[hidden]` reset" — including why plain `display: none` in the kit
  wouldn't do it (a project's stylesheet loads after and wins on source order).
  Audited first across every project holding kit tokens: onething, fridgechef,
  wjeather, lectureScripts and WritingPlanning use the attribute nowhere at all,
  so the change could not alter any existing rendering. Only two `kit.css`
  copies exist — di200-fieldnotes and wjeather — and both were re-synced from
  canonical; di200's had also drifted, missing the `purple-gray` scale.
  di200-fieldnotes dropped its local one-line patch in favor of the kit's.
- **di200-fieldnotes hit the Notion select-option wall and got a `NOTES.md`.**
  Notion never invents a `select` option on write, so every student's first note
  was a 400 during the 2026-09-14 visit; the same property exists on two
  databases and fixing one wasn't enough. Not a kit matter, but the project now
  carries its own `NOTES.md` in this repo's shape — open items first, reasoning
  underneath — which is a pattern worth repeating in other projects.

### 2026-09-11

- **di200-fieldnotes: the form reordered around what it actually collects.**
  The five things a student is there to record are the observation, the spot,
  the time, and — set once per visit — who they are and which session it is.
  The form had led with Time, which is prefilled and rarely touched, and
  buried Spot sixth under kind/count/photo. Now: what happened, spot, time,
  a rule, then the tags. Three behavior changes worth reusing — the time
  stamps on the first keystroke rather than when the form opened (the form
  can sit open a long while before anything happens); known names are chips,
  which is also how the spelling stays consistent enough for Notion to group
  by it; and Save sticks to the bottom of the viewport. The last two are
  written up in RULES.md "Structure". Found on the way: the `[hidden]` gap
  in `kit.css`, above.
- **The kit's no-build path, used for real.** `~/Code/di200-fieldnotes` is a
  one-screen phone form for class fieldnotes: plain `index.html` linking a
  copied `kit.css`, served by a Cloudflare Worker (static assets plus a small
  `/api`), no framework. Dark mode is the RULES.md token flip in a
  `prefers-color-scheme` block, `kit.css` untouched, as in wjeather. New in
  RULES.md "Structure": choice chips (radio under a pill, inverted when
  checked). Contrast checked: the accent button is `white-0` on `pink-5` at
  4.78:1, AA but not AAA for its bold 16px label; everything else on the page
  clears AAA.
- **The slideshow pattern got a second project, and a version-control rule.**
  `WritingPlanning/gd420/exhibiting-ness` (an are.na archive about exhibiting
  graphic design, built to project in a studio class) reuses chair-ness's
  generator rather than forking it — `build_slideshow.py` gained `--root`,
  `--title` and `--channel-label`, and treats its chair-specific metadata
  file as optional; chair-ness's own builds verified byte-identical after.
  The hard lesson is in RULES.md "Slideshows / unattended players": the
  fetched image folder is a cache, it is re-fetchable from one command, and
  it must be gitignored *before* the first commit. It wasn't, and 268 MB went
  to GitHub — recovering needed a history rewrite and a force-push.

- **Icons became a family.** One frame across every site and app — white
  square ground, brown bordered square, stacked-outline shadow — with one
  pale fill and a monogram in the site's own face varying. RULES.md "Icons"
  carries the rule and the export sizes (SVG tab icon, 180px iOS, 192/512
  manifest, 1024 App Store).
- **wjeather is the first app built on the kit** (SvelteKit + Tailwind 4 on
  Cloudflare), and the first to push it into data. New in RULES.md: "Using the
  kit with Tailwind (v4)" (the mapping recipe), "Color: tints behind text"
  (the step 0–2 / 7–9 budget, and how the scales actually read on screen),
  "Data on screen" (one variable per channel, pink primary, dashed second
  series). "Structure" gained the data-gradient exception. Dark mode shipped
  per project for the first time.
- **Standing practice:** design decisions made in any project that touch this
  system get written here as part of the work, not after.
- **The original Wjerk palette is written down.** Nineteen colors plus the YGB
  gradient, read from the Figma styles into RULES.md with each one's nearest
  kit token and contrast. The kit grew from it, but lost its true blues and
  Golden Rod, and hardened its pink.
- **`kit.css` gained two scales: `cornflower` and `goldenrod`.** The lost
  Wjerk colors, rebuilt on the shared lightness grid so step N means the same
  thing in every scale. No existing token changed.
- **`purple` moved bluer, 336° → 315°.** Same lightness and chroma; it had
  drifted pinker than the original and read as the accent.
- **OOKB → Wjerk.** The palette is named Wjerk throughout the docs now; the
  Figma styles keep "OOKB Palette" so the decks' library doesn't break, and
  the ookb.co domain family is unchanged. White and Black became kit tokens,
  `--wjerk-white` (#F8FAE7) and `--wjerk-black` (#2D2826), and the kit's
  `--color-bg` / `--color-text` point at them — 13.73:1, down from 16.94:1
  with `gray-0` / `brown-8`, still AAA. Projects pick it up when they re-copy
  `kit.css`.
- **White and Black became scales: `white-0…9` and `black-0…9`.** Papers and
  inks, so the long-running cream-and-brown-black story has range of its own.
  `white-0` and `black-9` are the originals exactly; `--wjerk-white` /
  `--wjerk-black` are now aliases for them. Every white holds the Black at AAA;
  every black is AA text on the White; `black-7` is the palette's Brown.
- **Changelog merge conflict resolved.** The two sides held different
  entries (2026-08-27 ×2 vs. 2026-08-29 and 08-30), so both were kept and
  put in date order; nothing was dropped.
- **Dark mode's status colors are mapped.** Success, warning, danger and info
  flip to step 3 of their own hue (~10:1 on `brown-9`), their panels to step 8,
  and the pressed accent to `pink-2` — in RULES.md "Dark mode" and in
  `scripts/contrast.py`, which now audits clean in both modes. The 15 failing
  dark pairs are gone.
- **The softer pink replaced the hot one.** The pink scale was rebuilt at the
  original Wjerk Pink's chroma (0.178, down from 0.226) — same lightness and
  hue per step. Accent 4.78:1 on the White, dark accent 8.80:1; every
  wjeather pink line still ≥3.41:1.
- **The kit was re-copied into the projects.** onething (`src/app.css`,
  `src/lib/palette.css`) and fridgechef (`app/palette.css`) got every changed
  value — pink, purple, and onething's ground and text — plus the new
  goldenrod, cornflower, white and black scales. The two live di200 lecture
  decks took the purple values only; their own background, text, accent and
  font were left alone, and the backup copy was skipped.
- **wjeather's wind drift is built** — the first motion idea in any project;
  see RULES.md "Motion".
- **wjeather got an on-demand key**, and RULES.md "Data on screen" gained the
  rule behind it: an abstract screen needs a way in for sighted viewers, a `?`
  opening a native dialog, never shown first, samples drawn from the screen's
  own tokens.
- **`purple-gray` added; cloud now differs day from night.** The last of the
  Wjerk palette's missing hues (Purple Gray ≈ `purple-gray-5`). wjeather's
  cloudy hours take the warm gray by day and the purple-gray after dark —
  siblings by design, distinct from the clear night and from rain.
- **The sky bands' blur came out.** Edges are hard at every hour now; the
  cloud-cover-softens-the-edge idea is gone, and with it the only use for the
  cloud-cover reading, so wjeather stopped fetching it. Cloud still shows as
  its own band color. See RULES.md "Structure: rules, not chrome".

### 2026-08-30

- **Added "Slide decks: talks vs. teaching support" to RULES.md**, from a
  sampled review of the 25 lecture PDFs Kristian dropped in `reference/`
  (2010–2026). Key finding: the expressive full-bleed/collage/aphorism
  look isn't new — it's fully present by 2021 (`FreeOpenCulture`) and the
  2026 decks intensify it rather than invent it. The real split is genre
  (public talk vs. teaching-support handout), not era — a 2023 teaching
  deck is as plain as a 2010 one.
- New concrete rules captured: 16:9/16:10 canvas (maximize full-screen);
  full-bleed-to-the-edge as a deliberate exception to the kit's usual
  "pin the box, contain scales into it" image sizing; slide text must
  cue-the-speaker or illustrate/metaphorize rather than restate spoken
  words (confirmed directly, ties to the metaphor/illustration examples
  cataloged in RULES.md); a recurring "TYPE: / IMAGE:" credit-caption
  convention; the vintage-etching/mascot-collage compositing device as an
  active technique, not just an image-sourcing preference.
- `reference/` PDFs were sampled (page slices via PyMuPDF), not read
  page-by-page in full — see open questions for what's still unexplored
  (the teaching-deck genre specifically).

### 2026-08-29

- **Added "PDF generation" and "Slideshows / unattended players" to
  RULES.md**, extracted the same way every other section here was —
  from what's actually shipped, this time in `syllabiBuilder`'s
  Markdown→pandoc→WeasyPrint pipeline and `chair-ness`'s
  `build_slideshow.py` ambient-mode player, rather than from a `kit.css`
  screen-CSS pattern.
- **Added two drop-in template files**, not just documentation:
  `slideshow-template.html` (the ambient two-layer pattern — confirmed as
  the default to reach for going forward, not just one of chair-ness's
  four build variants) and `print/` (`md2pdf.sh`,
  `pandoc-template.html`, `print.css`), generalized from their
  syllabus/chair-ness-specific originals. Both work with zero setup
  (system fonts, no external assets) and take on a project's real content
  by editing values in place rather than templating.
- **Font embedding note**: chair-ness's base64-embedded OFL fonts were a
  narrow fix (one self-contained file, no venue wifi guaranteed, and a
  single copy has to travel into another repo's deploy) — not a slideshow
  default. `slideshow-template.html` doesn't embed anything; link fonts
  normally unless one of those specific constraints applies.
- Kristian may provide PDFs and/or Figma prototypes showing more of the
  slide-design vocabulary beyond what chair-ness currently covers — revisit
  `slideshow-template.html` against those once supplied (see open
  questions).

### 2026-08-27 (later)

- **Three decks arrived and recalibrated the density rule, then a fourth fact
  rescoped it.** "On Mending," "On Making Stuff," and "Loose Threads" (all
  2026, all shared as Google Slides) run two to eight words a slide against
  `di200-wk1`'s median of 58. But these are five-to-ten-minute ceremonial
  talks, not lectures — so the number is now scoped to that form and the
  lecture ceiling is deliberately left open rather than guessed at.

- **The deck is the essay's pull-quotes.** All three lift their slide text
  nearly verbatim from prose written first. "On Mending" is six fragments from
  the FEC remarks; "Loose Threads" takes four of five slides straight from its
  own text. This is the practical mechanism behind "the slide is not the
  script" — the explanation stays in the essay because the essay still exists.

- **One axis of visual coherence, never two.** Subject ("On Mending": seven
  painters of nets, 1634–1954; `chair-ness`: all chairs, any style), period
  ("On Making Stuff": unrelated subjects inside 1864–1915), or kind (all
  paintings — which is also a noise filter, since keyword searches otherwise
  return vessels and daggers). Measured: "chair" plus Victorian etchings
  returns zero usable results where either alone returns plenty.

- **The title is a formula** — abstract noun phrase plus a plain-speech
  parenthetical, usually opening "or,". All three follow it.

- **`bjorn-voice` gained the saturated metaphor register.** The restrained
  ratio was derived from "Mending" and stated as universal; "Loose Threads"
  saturates instead — twenty-odd agricultural touches — and is the one he likes
  best. Saturation needs three things at once: wordplay-generating vocabulary,
  a title that admits the conceit is pushed, and real darkness early to earn
  the lightness. Also recorded: staging a failed metaphor as the opening move.

### 2026-08-27

- **RULES.md gained eight `## Presentations:` sections** — the first
  medium-specific block in the document, covering decks, projected
  slideshows, and render-to-PDF work. Everything in web layout so far had
  assumed a scrolling page; a fixed-aspect slide read in a room is a
  different constraint.

  The governing rule is **the slide is not the script**. A lecture is two
  documents and the deck is not the one carrying the argument — most
  explanatory prose on a slide is already written in the script file
  beside it. A slide gets only what reads better in the eye than the ear:
  a name, a list, a comparison, or a line worth quoting.

  Measured from `~/Code/lectureScripts/lecture-design-thinking/
  di200-wk1-deck.html`, 67 slides. Median ~58 words per slide; 13 slides
  over 75. The useful finding was the opposite of expected: **the
  aphoristic voice is already there** — 72% of that deck's `.lead` lines
  and headings run 13 words or under, and those are the strong ones
  ("Consent is not transitive", "You cannot code a vibe"). The failure is
  dilution, not absence, so the rule protects something present rather
  than installing something new.

  The best diagnostic to come out of it: **never shrink type to fit.**
  That deck carries 10 inline `font-size` overrides below its own scale,
  and every one marks a slide that should have been split. Spending the
  type scale to hide overflow destroys the only warning the system gives.

- **Image slots replace hardcoded filenames.** A slide declares
  `data-img` plus a `data-img-brief` describing what the image is *for*,
  so the slot can be searched against and can prompt you. Paired with a
  loud/silent build split: unfilled slots are conspicuous on the desk and
  silent when projected.

  This came out of noticing that `di200-wk1`'s five beat images are still
  missing while its `images/README.md` explicitly designs for silence —
  quiet fallback, credit line commented out. Correct for the podium,
  wrong for the desk, and the reason the gap persisted.

- **Sourcing gained a defined order**: are.na channels first, then the
  three no-key museum APIs (Met, Art Institute of Chicago, Cleveland),
  then Wikimedia Commons last. The Images "Sourcing" rule already said to
  check are.na first; this makes it a cascade and fills in the museum
  half, which the old list (photography-weighted — FSA, Flickr Commons)
  did not cover for paintings.

  The division of labor: machine narrows, you choose, machine writes the
  credit line. Metaphorical judgement does not automate; filtering four
  million objects to forty does.

- **Local files, never hotlinks, for anything projected** — network is not
  a runtime dependency in a room you do not control. `chair-ness` already
  models the two-build split from one manifest, and gitignores its caches
  (423 images, 348MB on disk, 5.5MB `.git`).

### 2026-08-26

- **Dark mode moved from deferred to specified.** The chair-ness exhibition
  slideshow (`~/Code/chair-ness`) needed a dark treatment for gallery
  projection, so the palette got built and contrast-checked for real rather
  than in the abstract. It turned out to need no new colors — it is the
  brown scale with its ends swapped, `--brown-9` ground and `--brown-0`
  text, with `--pink-3` as the accent in place of light mode's `--pink-5`.
  RULES.md "Dark mode" now carries the measured ratios and the semantic
  token mapping.

  The useful finding: `--brown-4` (7.06:1) is the dimmest rung that still
  clears AAA on `--brown-9`. `--brown-5` looks like a usable gray and is
  not — 4.36:1, which fails AA for normal text. That is exactly the kind of
  "muted" tone RULES.md "Contrast" warns about.

- **Images gained "Sizing" and "Type over images."** Both came out of the
  same project. The sizing one is a genuine trap: `object-fit: contain`
  only fills the box it is given, so `max-width`/`max-height` leave small
  images floating at natural size. The type rule is a contrast requirement
  — light type over photographs of unknown content cannot be verified, so
  it goes on an opaque block.

- **Motion gained an exception for auto-advancing media**, with the
  `prefers-reduced-motion` obligation and length-scaled dwell time.

### 2026-08-07
- Folded `Personal tropes.txt` into the system: added "Ethos: do more with
  less," "Color: yellowish-gray background, dark brown line work" (already
  the kit.css default, now documented as deliberate), "Typography: the
  roster" (named libre typeface shortlist), "Typography: rotation as an
  accent," and an Images "Style" note on Victorian etchings — all in
  RULES.md.
- Added `.tilt` utility to `kit.css` for the rotation-as-accent trope.
- Left Friz Quadrata out of the shared roster (proprietary, conflicts with
  the open/libre rule) — see open questions for the libre-alternative
  idea.
- Left "the four freedoms, but for signs on substrates" as an open
  question rather than a rule — not developed enough yet to assert.

### 2026-07-23
- Added `showcase.html` — a live reference page (`<link>`s `kit.css`
  directly) showing the type scale, semantic color pairs with computed
  WCAG contrast ratios, the raw 10-step color ramps, and components
  (`.btn`, `.tag`, `.panel`, `.divider`, `.frame-thick`/`.frame-thin`,
  focus states), plus a side-by-side of `Code/oblique`'s independently-
  arrived-at equivalents (`.cool-border`, pill link, self-hosted
  display font).
- Added a baseline-grid type scale to `kit.css` (`--text-2xs` through
  `--text-3xl`, paired `--leading-*` line-heights on a 6px/0.375rem grid) —
  see RULES.md "Typography: baseline grid, not a ratio scale."
- Wired `html`/`body`, `h1`–`h6`, `p`, `small`, `.label-upper`,
  `.caption-muted`, `.panel-footer`, and `.btn` to the new type tokens.
  `.label-upper`/`.caption-muted`/`.panel-footer`/`.btn` changes are
  zero-visual-diff — their old hardcoded sizes matched scale rungs exactly.
- Added a References section to `README.md`: Bringhurst (*Elements of
  Typographic Style*), Lupton (*Thinking with Type*), Tim Brown ("More
  Meaningful Typography," *Flexible Typesetting*), Alan Dalton ("Good
  designers, bad websites: a proposal").
