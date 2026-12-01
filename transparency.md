# Transparency: the receipt

Started 2026-11-30, after reading Set Margins' Engage page. A working file,
like `type-questions.md`: ideas, sources, the spec line, the method, and
the first one filled in. RULES.md "Transparency" has the short rules.

## The idea

A transparency page shows the receipt, not just the result. What it cost.
What it's made of. Who got paid. What it put into the air. Set Margins
publishes the money. Almost nobody in design publishes the materials and
the carbon. That half is ours.

## Two receipts

- **Made: a production receipt.** Anything I make: books, papers,
  shirts, signs, sites, case studies. Trim, paper, process, run, cost,
  who got paid, kg CO₂e. Home: bjornmeansbook.com, and each case study.
- **Collected: a provenance receipt.** Anything I gather and show:
  library.wjerk.shop, the are.na channels, salvaged chair parts. Where it
  came from, how, at what cost, and what the collection earns.

Same habits for both: the same columns every time, the method linked from
every line, every count dated.

It belongs to the ethos. Do more with less only means something if the less
is counted.

## Where it's been done (2026-11-30)

**Money**
- Set Margins, setmargins.press/engage (Transparency tab). Day rates (€40
  and €65 ex VAT), authors keep rights, site content CC 4.0, the legal
  form and the business plan in public. Written as a manifesto; long. The
  idea is better than the layout.
- Buffer, buffer.com/transparency and buffer.com/salaries. Finances and
  every salary public since 2013. A plain dashboard. They publish the
  formula, not only the numbers.
- David Revoy, davidrevoy.com/article802/where-money-goes. One drawing of
  where the $16.50 for his self-published comic goes. CC BY 4.0. The
  closest model for a book.
- Orange Hat Publishing, orangehatpublishing.com/?p=11327. A small press
  that published its royalty split: 78.8% to authors, 21.2% to the press.

**Materials and supply chain**
- Patagonia, The Footprint Chronicles. Started as its own section, later
  moved onto every product page. That move is the lesson: a transparency
  page in a corner gets ignored; a spec line on the object gets read.

**Carbon per object**
- Allbirds, a kg CO₂e number on every product, with a published method
  that says what is left out (head office emissions sit at company level,
  not in the product). The warning: they were open about carbon and closed
  about turnover and ownership. One honest number can cover for hiding the
  rest.

**The medium's own energy**
- Low-tech Magazine, solar.lowtechmagazine.com/power. A solar server in
  Barcelona with live power data. The page's background shows the battery,
  and the site goes offline in long bad weather. The transparency is the
  design, not a page about it. Closest to what we're after.

## The spec line

Same columns every time, in the order a printer would ask:

| Field | What goes in it |
|---|---|
| No. | The catalog number (RULES.md "Book documentation") |
| Trim | Width × height |
| Pages | Including blanks |
| Sheets | Physical sheets per copy, and their size |
| Paper | Stock, weight, new or reused, where from |
| Process | Riso, laser, offset, newsprint; inks or drums |
| Binding | Staple, stab, perfect, loose |
| Run | Copies printed, and copies left |
| Cost / copy | Materials + printing, then labor separately |
| Paid to | Who got money, and who worked for free |
| kg CO₂e / copy | A range, with the method linked |
| Page weight | The web page's size and requests |
| License | Text, images, data, fonts |

## The method (draft)

Publish this once. Link it from every spec line.

- **Boundary.** Materials, printing, and getting a copy to a reader.
  Not the design hours, the laptop, or the commute. Say so on the page.
- **Reused paper counts as zero fiber.** Its making was charged to its
  first life. Count only new stock. This is the rule that rewards
  printing on paper that's already waiting.
- **New paper, ink, masters, toner:** mass × a published emission factor.
  Name the source of each factor next to it.
- **Machine energy:** kWh for the run × the local grid's factor (Baltimore,
  2026: TK, with source).
- **The web page:** bytes transferred × one published model's kWh per GB ×
  grid factor. Pick one model, name it, keep it, so books compare.
- **Per copy:** divide setup (masters, proofs, waste sheets) by the run.
  Small runs carry big setup. Show that, don't hide it.
- **Ranges, not decimals.** "≈ 0.1–0.3 kg" is honest; "0.21 kg" claims a
  precision we don't have.
- **Publish the bad numbers too.** A spec line that only shows wins is a
  brochure.
- **Draw at least one.** Revoy's drawing beats a table.

## First draft: *A Library*

Facts from `bjornmeansbear/library` (`book/book.toml`, the 2026-11-27
final-draft snapshot) and the live site. TK means a number only Kristian
has.

| Field | *A Library* |
|---|---|
| No. | TK (first in the Bjorn Means Book catalog?) |
| Trim | 5.5 × 8.5 in (half letter) |
| Pages | 46 |
| Sheets | 23 leaves, French fold, one leaf per 11 × 17 sheet, printed one side; plus a cover sheet |
| Paper | Interior: reused one-sided 11 × 17, old printing folded inside. Cover: black paper, new or reused TK |
| Process | Risograph, MICA. Black and green (riso Green); cover gold on black. Masters: 23 black, up to 23 green, 1 cover, per run |
| Binding | TK |
| Run | TK printed / TK left |
| Cost / copy | TK materials and masters; TK labor |
| Paid to | TK (MICA riso: paid, or a staff perk?) |
| kg CO₂e / copy | TK. Interior paper counts as zero under the method; the cost sits in masters, ink, the cover sheet and the riso's power |
| Page weight | bjornmeansbook.com/a-library: about 344 KB uncompressed, 9 requests, images 233 KB (measured 2026-11-30, warm cache) |
| License | New text CC BY-SA 4.0; catalog data open at library.wjerk.shop/library.json; 13 faces mostly SIL OFL; book titles and covers belong to their owners |

**Things this draft shows already:**
- The catalog moves. The book drew 439 books on 2026-11-26. The repo's
  synced data held 538 on 2026-11-30, and the live site said 571 the same
  night. The edition is the date of the sync. Say which.
- The French fold costs twice the paper of a duplex book. Reused paper
  makes that a fair trade. Without the method, the spec line would make it
  look worse than it is. That's the argument for publishing the method.
- Most of the carbon is setup, not paper. A bigger run gets cheaper per
  copy. That is a real tension with making only what's needed. Show it.

## The provenance receipt: library.wjerk.shop

What the site already shows (2026-11-30):
- The whole catalog as open data (library.wjerk.shop/library.json).
- Where each spine's size came from (**Size from**: a catalog, calipers,
  an estimate from pages, or a guess).
- A one-line disclosure on the Bookshop.org affiliate links.

That's a good start. What's missing is where each book came from.

**Fields to add in Notion:**

| Field | Values |
|---|---|
| Acquired | new, used, gift, review copy, free table, library sale, found |
| From | the shop, person or place, in words ("Normals, Baltimore") |
| Paid | what it cost, or blank. Optional: publish it or not, decide once |
| When | year acquired, roughly |

**On the site:**
- **One summary line on the shelf label.** "571 books: X used, Y new,
  Z gifts, as of [date]." A used book is the lowest-carbon book to own;
  the line says it without saying it.
- **The count is always dated.** Never a bare "571 books."
- **The affiliate links' earnings, published.** A number per year, the
  way Buffer publishes revenue. A disclosure says a link pays; the number
  says how much.
- **The card shows Acquired and From**, small, under the spec, like
  **Size from**. A book with a story ("found on the free table at MICA")
  is the best kind of note.
- **Filter by Acquired.** "Show me everything I bought used" is a shelf
  worth browsing.

**Kept off the site:** nothing about who gave a gift beyond a first name
or "a friend", unless they'd want it.

## Open questions

- Where does the spec line live: the book's page on bjornmeansbook.com,
  the colophon, or both? (Patagonia says: on the object.)
- One method for books, newspapers, shirts, signs and sites, or one per
  medium? One is better if it holds.
- Which emission-factor sources? Pick once, name them, keep them.
- Money: publish rates the way Set Margins does, or only per-project
  costs?
- A drawn version: which book first?
- Library: publish the price paid per book, or only the totals?
- Library: does a collected thing ever get a carbon number (shipping a
  new book vs walking to a used shop), or is the Acquired field enough?
- Other collections: the are.na channels and the chair-ness salvage get
  the same provenance receipt?
