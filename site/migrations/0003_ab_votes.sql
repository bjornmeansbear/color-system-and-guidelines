-- Pairwise votes from /ab: two whole palettes shown as pages, one picked.
-- a and b are set names from tools/candidates-roundN.json. pick is a, b,
-- both (both good) or neither. The same pair can come up again, so there's
-- no uniqueness: each row is one decision. voter is the same random browser
-- id /vote uses; it identifies nobody.
CREATE TABLE ab_votes (
  id TEXT PRIMARY KEY,
  round INTEGER NOT NULL,
  a TEXT NOT NULL,
  b TEXT NOT NULL,
  pick TEXT NOT NULL CHECK (pick IN ('a', 'b', 'both', 'neither')),
  voter TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX ab_votes_round ON ab_votes (round);
