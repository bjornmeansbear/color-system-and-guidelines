# Wjavelength
## color-system-and-guidelines (Wjerk's Color Systems and Design Guidelines)

The brand guide for all my projects (OOKB, Wjerk, and the rest): color and
type, in one place so each new project starts from the same rules instead of
reinventing them. The rest of my design rules (interfaces, books, talks, how
to decide) live in wjerk-notes and are published on
[Bjornpaedia](https://bjornpaedia.wjerk.shop/static/Design%2520Rules.html).

Pink accent on a warm cream ground, dark brown line work, solid rules instead
of shadows, open/libre type, a 6px baseline grid.

## Use it

- **On a web page:** copy `kit.css` into the project and `<link>` it. No
  build step, no package. Override `--color-accent`, `--color-bg` or
  `--font-display` if the project has a reason to.
- **After the kit changes:** `python3 scripts/sync.py --all` re-copies it
  into every project that hasn't edited its copy, then reports any palette
  values pasted elsewhere that went stale (`--dry-run` to look first).
- **Before shipping a color pairing:** `python3 scripts/contrast.py pair
  <fg> <bg>`, or `find <bg>` for everything that passes on a ground.
- **To use a picked set:** `<html data-set="name">`. The sets marked USE
  THIS are listed at https://wjavelength.wjerk.shop/results. To pick one:
  `python3 scripts/pick.py add <name> <ground> <text> <accent>` (checks AA,
  writes it into `kit.css`), then redeploy the site and run `sync.py`.

## What's here

| | |
|---|---|
| `kit.css` | Tokens (color scale, semantic layer, type scale) plus the base reset and primitives. The source of truth for every value. |
| `RULES.md` | Why each color and type rule exists, with the sources behind them. Read the section before working in that area. |
| `NOTES.md` | Open questions and a dated changelog. Read this first when picking work back up. |
| `catalog.txt` | The Bjorn Means Book numbers, BMB 001 onward, in the order finished. |
| `showcase.html` | The kit rendered live. Open it in a browser. |
| `scripts/` | `contrast.py` (WCAG checker), `lint.py` (loads pages in a headless browser and checks them against RULES.md), `drift.py` (finds stale pasted colors; `--fix` rewrites them), `sync.py` (re-copies the kit into projects), `pick.py` (adds or removes a picked set in `kit.css`), `package-skill.sh` (builds the claude.ai skill), `bitmap.sh` (turns 1-bit engraving TIFFs into CSS masks you can color with any token). |
| `print/` | Markdown → pandoc → WeasyPrint PDF pipeline. Its rules: "PDF generation" in [Book Rules](https://bjornpaedia.wjerk.shop/static/Book%2520Rules.html). |
| `slideshow-template.html` | A one-file unattended slideshow. Its rules: "Slideshows / unattended players" in [Talk Rules](https://bjornpaedia.wjerk.shop/static/Talk%2520Rules.html). |
| `tools/slideshow/` | Builds slideshows from an are.na archive. |
| `tools/commons/` | Finds public-domain slide imagery from a metaphorical brief. |
| (moved) | Bjook, the book tool (poems, and newspapers), now lives in `~/Code/bjook`. Its rules: "Bjook" in [Book Rules](https://bjornpaedia.wjerk.shop/static/Book%2520Rules.html). |
| `SKILL.md` | The `bjorn-design` skill: the always-loaded summary that points into RULES.md. |
| `site/` | Wjavelength, the website for the system: palette, contrast cheat sheet, rules, and a voter for color sets. SvelteKit on Cloudflare Workers; reads `kit.css` and `RULES.md` at build. See `site/README.md`. |

The writing side lives in its own repo, `~/Code/bjorn-voice`.

## License

Public domain (Unlicense). See `LICENSE`.
