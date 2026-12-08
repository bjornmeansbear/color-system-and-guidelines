// Rounds of A/B candidates, written by scripts/generate.py into ../tools.
// Read at build time, like kit.css, so the page can't show a set the
// generator didn't make.

export interface AbSet {
	name: string;
	hex: {
		ground: string; text: string; muted: string; action: string; link: string;
		kinds: Record<'quote' | 'object' | 'person' | 'term', string>;
	};
	roles: Record<string, unknown>;
	measured: {
		contrast: { text: number; muted: number; action: number; link: number; text_on_kinds: number[] };
		distance: Record<string, number>;
		balance: { mode: 'light' | 'dark'; ground: string };
	};
	features: Record<'dark' | 'warm' | 'loud' | 'ground_chroma' | 'text_contrast', number>;
	ask: string[];
	from_pick?: string;
	kept_from?: string;
}

const files = import.meta.glob<AbSet[]>('../../../tools/candidates-round*.json', { eager: true, import: 'default' });

export const ROUNDS = new Map<number, AbSet[]>(
	Object.entries(files)
		.map(([path, sets]) => [Number(path.match(/round(\d+)\.json$/)![1]), sets] as [number, AbSet[]])
		.sort((x, y) => x[0] - y[0])
);
export const LATEST = Math.max(...ROUNDS.keys());
export const PICKS = ['a', 'b', 'both', 'neither'] as const;

// Votes cast before a round lived on Wjavelength (round 1 ran on a test
// page). Kept in ../tools/votes-roundN.json and counted with the rest.
export interface ArchivedVote { a: string; b: string; pick: (typeof PICKS)[number] }
const archived = import.meta.glob<{ votes: ArchivedVote[] }>('../../../tools/votes-round*.json', { eager: true, import: 'default' });
export const ARCHIVED = new Map<number, ArchivedVote[]>(
	Object.entries(archived).map(([path, f]) => [Number(path.match(/round(\d+)\.json$/)![1]), f.votes])
);
