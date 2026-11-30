-- Two additions, both with defaults, so every earlier vote keeps its meaning.
--
-- look: 1 for the first time a person sees a set, 2 when the voter deals a
-- set they (or anyone) already liked back to them for a second look. With
-- thousands of possible sets, random dealing almost never repeats one, so
-- second looks are how a set earns enough votes to be called reliable.
--
-- source: where the vote was cast. 'wjavelength' is the voter at /vote,
-- 'trady' is the yes/no on trady.ookb.co, which votes on the color kit
-- it's showing. Same sets, same rules, so the tallies merge.
ALTER TABLE votes ADD COLUMN look INTEGER NOT NULL DEFAULT 1 CHECK (look IN (1, 2));
ALTER TABLE votes ADD COLUMN source TEXT NOT NULL DEFAULT 'wjavelength';

-- One vote per person per set per look: a second look is its own vote,
-- and voting again within a look replaces it.
DROP INDEX votes_once;
CREATE UNIQUE INDEX votes_once ON votes (voter, ground, text, accent, look);
