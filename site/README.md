# Wjavelength

The website for the Wjerk color system: the palette, the step contrast cheat
sheet, the rules, a `kit.css` download, and a voter where people say yes or no
to random sets of ground, text and accent that all pass AA.

It reads `../kit.css` and `../RULES.md` at build time, so it can't drift from
the kit. The kit itself stays a plain file with no build step; only this
folder has one.

Live at https://wjavelength.wjerk.shop/. SvelteKit on Cloudflare Workers
(OOKB account), with votes in a D1 database.

## Run it locally

```sh
npm install
npm run db:migrate:local   # makes the local vote table, once
npm run build
npx wrangler dev           # http://localhost:8787, with a local vote database
```

`npm run dev` also works for editing pages; voting needs the database, so
test the vote and results pages under `wrangler dev`.

## Deploy

```sh
npm run build && npx wrangler deploy
```

The database and the `wjavelength.wjerk.shop` domain are already set up in
`wrangler.jsonc`. A new migration in `migrations/` goes live with
`npx wrangler d1 migrations apply wjavelength --remote` before deploying.

Redeploy after changing `kit.css` or `RULES.md`, too: the site reads them at
build time.

## How it fits together

- `src/lib/palette.ts` parses `kit.css`, does the WCAG math, and makes the
  random sets. The vote endpoint re-checks every set with the same rules, so
  only sets the voter could have shown are counted.
- `src/routes/rules` renders `RULES.md`, with local file paths stripped.
  `NOTES.md` is never published.
- `migrations/` holds the vote table. Each browser keeps a random id so a
  person's vote on a set counts once per look; it identifies nobody.
- Second looks: random dealing almost never repeats a set, so one card in
  four comes from `/api/second-looks`, sets someone already liked, shown
  blind. A second look is its own vote (`look = 2`).
- Results lead with go-to sets (at least 2 yes, no more than one no in four),
  each with its ratios and a Copy tokens button. Lists rank by the Wilson
  lower bound, so a set with one yes doesn't outrank one with forty.
- `/ab` is a pairwise vote on whole palettes: ground, text, muted, action,
  link and four kind tints, each set drawn as a small page. The sets come
  from `scripts/generate.py`, which writes `../tools/candidates-roundN.json`;
  the newest round is open, older ones show their ranking. Votes go to the
  `ab_votes` table (migration 0003). Round 1 ran on a test page; its votes
  are in `../tools/votes-round1.json` and count with the rest. To start a
  round, run the generator with `--votes` for the last round's votes
  (export them from `ab_votes` to `tools/votes-roundN.json`), then deploy.
- [To Really Appreciate Design You](https://trady.ookb.co/) votes on its 13
  color kits through `/api/vote` (CORS allows that origin and localhost).
  `src/lib/trady-kits.ts` lists the kits; it has to match trady's
  `trady.css` and `vote.js`.
