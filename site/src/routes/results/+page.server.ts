import { env } from 'cloudflare:workers';
import { BY_NAME, PICKS, contrast, familyOf, votedPairs } from '#lib/palette.ts';
import { TRADY_KITS, TRADY_BY_KEY, setKey } from '#lib/trady-kits.ts';
import type { PageServerLoad } from './$types';

export const prerender = false;

interface Row {
	n: number;
	yes: number;
}

/**
 * Wilson score bounds for a yes-share: how sure we can be, given how few
 * votes there are. Ranking by the lower bound keeps a set with 1 yes from 1
 * vote from outranking one with 40 from 45.
 */
function wilson(yes: number, n: number, z = 1.96) {
	if (n === 0) return { low: 0, high: 1 };
	const p = yes / n;
	const denom = 1 + (z * z) / n;
	const center = p + (z * z) / (2 * n);
	const spread = z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n));
	return { low: (center - spread) / denom, high: (center + spread) / denom };
}

const scored = <T extends Row>(r: T) => ({ ...r, share: r.n ? r.yes / r.n : 0, ...wilson(r.yes, r.n) });


function tally(rows: (Row & { key: string })[]) {
	const out = new Map<string, Row>();
	for (const r of rows) {
		const t = out.get(r.key) ?? { n: 0, yes: 0 };
		t.n += r.n;
		t.yes += r.yes;
		out.set(r.key, t);
	}
	return [...out].map(([key, t]) => scored({ key, ...t })).sort((a, b) => b.low - a.low);
}

/**
 * A go-to set has won at least twice (two people, or one person on a first
 * and a second look) and has lost at most one vote in four.
 */
const isGoTo = (s: Row) => s.yes >= 2 && s.yes * 4 >= s.n * 3;

// Sets marked USE THIS in kit.css (scripts/pick.py).
const PICK_BY_KEY = new Map(PICKS.map((p) => [setKey(p), p.name]));

export const load: PageServerLoad = async () => {
	const db = env.DB;
	if (!db) return { connected: false as const };

	const [totals, setRows, pairRows] = await Promise.all([
		db
			.prepare(
				`SELECT COUNT(*) AS votes, COUNT(DISTINCT voter) AS voters, COALESCE(SUM(liked), 0) AS yes,
				        COALESCE(SUM(look = 2), 0) AS second, COALESCE(SUM(source = 'trady'), 0) AS trady
				 FROM votes`
			)
			.first<{ votes: number; voters: number; yes: number; second: number; trady: number }>(),
		db
			.prepare(
				`SELECT ground, text, accent, COUNT(*) AS n, SUM(liked) AS yes, MAX(created_at) AS latest
				 FROM votes GROUP BY ground, text, accent`
			)
			.all<{ ground: string; text: string; accent: string; latest: string } & Row>(),
		db
			.prepare(
				`SELECT 'accent' AS role, ground, accent AS other, COUNT(*) AS n, SUM(liked) AS yes
				 FROM votes GROUP BY ground, accent
				 UNION ALL
				 SELECT 'text', ground, text, COUNT(*), SUM(liked) FROM votes GROUP BY ground, text`
			)
			.all<{ role: 'accent' | 'text'; ground: string; other: string } & Row>()
	]);

	const sets = setRows.results
		.filter((s) => BY_NAME.has(s.ground) && BY_NAME.has(s.text) && BY_NAME.has(s.accent))
		.map((s) => ({ ...scored(s), kit: TRADY_BY_KEY.get(setKey(s)) ?? null, pick: PICK_BY_KEY.get(setKey(s)) ?? null }));
	const byKey = new Map(sets.map((s) => [setKey(s), s]));

	const goTo = sets.filter(isGoTo).sort((a, b) => b.low - a.low || b.n - a.n);

	// Liked once and waiting: the voter deals these back for a second look.
	const waiting = sets.filter((s) => !isGoTo(s) && s.yes >= 1 && s.share >= 0.5);
	const waitingShown = [...waiting].sort((a, b) => b.latest.localeCompare(a.latest)).slice(0, 24);

	const dropped = sets
		.filter((s) => s.n >= 2 && s.yes * 3 <= s.n)
		.sort((a, b) => a.high - b.high)
		.slice(0, 8);

	// trady's kits, all 13, voted on or not.
	const kits = TRADY_KITS.map((k) => {
		const s = byKey.get(setKey(k));
		return {
			...scored({ ground: k.ground, text: k.text, accent: k.accent, n: s?.n ?? 0, yes: s?.yes ?? 0 }),
			kit: k.name,
			pick: PICK_BY_KEY.get(setKey(k)) ?? null
		};
	}).sort((a, b) => b.low - a.low || b.n - a.n);

	// Picked sets in kit.css order, with whatever votes they have, so a pick
	// that people start turning down shows it.
	const picked = PICKS.filter((p) => BY_NAME.has(p.ground) && BY_NAME.has(p.text) && BY_NAME.has(p.accent)).map(
		(p) => {
			const s = byKey.get(setKey(p));
			return { ...scored({ ...p, n: s?.n ?? 0, yes: s?.yes ?? 0 }), kit: TRADY_BY_KEY.get(setKey(p)) ?? null, pick: p.name };
		}
	);

	// A color is only good or bad next to another color, so nothing here is
	// tallied alone. Pairs (a ground with its accent, a ground with its text)
	// still gather votes faster than whole sets, since many sets share a pair.
	const pairs = pairRows.results.filter((r) => BY_NAME.has(r.ground) && BY_NAME.has(r.other));
	const withRatio = (role: 'accent' | 'text') =>
		pairs
			.filter((r) => r.role === role && r.n >= 2)
			.map((r) => ({ ...scored(r), ratio: contrast(BY_NAME.get(r.ground)!, BY_NAME.get(r.other)!) }));
	const topPairs = (role: 'accent' | 'text') =>
		withRatio(role)
			.filter((r) => r.share >= 0.5)
			.sort((a, b) => b.low - a.low || b.n - a.n)
			.slice(0, 10);
	const bottomPairs = (role: 'accent' | 'text') =>
		withRatio(role)
			.filter((r) => r.share < 0.5)
			.sort((a, b) => a.high - b.high || b.n - a.n)
			.slice(0, 10);

	// How close to the AA line people like to go. Contrast belongs to a pair,
	// so each set is placed by its text-on-ground and accent-on-ground ratios.
	const BANDS = [
		[4.5, 5, '4.5–5'],
		[5, 6, '5–6'],
		[6, 7, '6–7'],
		[7, 10, '7–10 (AAA)'],
		[10, Infinity, '10 and up']
	] as const;
	const band = (r: number) => BANDS.find(([lo, hi]) => r >= lo && r < hi)?.[2] ?? '4.5–5';
	const bandTally = (pick: (s: (typeof sets)[number]) => number) =>
		BANDS.map(([, , key]) => {
			const t = { key, n: 0, yes: 0 };
			for (const s of sets) {
				if (band(pick(s)) !== key) continue;
				t.n += s.n;
				t.yes += s.yes;
			}
			return scored(t);
		});
	const ratioOf = (a: string, b: string) => contrast(BY_NAME.get(a)!, BY_NAME.get(b)!);

	// The same pairing a level up: which scales sit well on which.
	const scalePairs = tally(
		pairs.filter((r) => r.role === 'accent').map((r) => ({ ...r, key: `${familyOf(r.other)} on ${familyOf(r.ground)}` }))
	).filter((r) => r.n >= 3);

	return {
		connected: true as const,
		totals: totals ?? { votes: 0, voters: 0, yes: 0, second: 0, trady: 0 },
		picked,
		goTo,
		waiting: { count: waiting.length, shown: waitingShown },
		dropped,
		kits,
		pairCounts: votedPairs(pairs),
		accentPairs: topPairs('accent'),
		textPairs: topPairs('text'),
		accentPairsBottom: bottomPairs('accent'),
		textPairsBottom: bottomPairs('text'),
		accentBands: bandTally((s) => ratioOf(s.accent, s.ground)),
		textBands: bandTally((s) => ratioOf(s.text, s.ground)),
		scaleTop: scalePairs.slice(0, 10),
		scaleBottom: scalePairs.filter((r) => r.share < 0.5).sort((a, b) => a.high - b.high).slice(0, 6)
	};
};
