import { env } from 'cloudflare:workers';
import type { PageServerLoad } from './$types';

export const prerender = false;

/**
 * Votes by pair: a ground and the color on it, whether that color was the
 * text or the accent in the set. A color is only judged next to another one,
 * so the pair is the smallest thing a vote says anything about.
 */
export const load: PageServerLoad = async () => {
	const db = env.DB;
	if (!db) return { pairs: [] as Pair[] };
	const { results } = await db
		.prepare(
			`SELECT ground, other, SUM(n) AS n, SUM(yes) AS yes FROM (
			   SELECT ground, accent AS other, COUNT(*) AS n, SUM(liked) AS yes FROM votes GROUP BY ground, accent
			   UNION ALL
			   SELECT ground, text, COUNT(*), SUM(liked) FROM votes GROUP BY ground, text
			 ) GROUP BY ground, other`
		)
		.all<Pair>();
	return { pairs: results };
};

interface Pair {
	ground: string;
	other: string;
	n: number;
	yes: number;
}
