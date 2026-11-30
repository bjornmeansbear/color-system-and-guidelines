import { json } from '@sveltejs/kit';
import { env } from 'cloudflare:workers';
import { BY_NAME } from '#lib/palette.ts';
import type { RequestHandler } from './$types';

export const prerender = false;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Sets worth another look for this voter, not given a second look by them
 * in the last 90 days. Taste drifts: after that a set can come back, and the
 * new vote replaces the old second look. Mostly sets someone liked, so a set has to win twice to count as a
 * go-to; about one in four is a set that was voted down, so a "no" is never
 * final and a set can come back. The voter deals them blind.
 */
export const GET: RequestHandler = async ({ url }) => {
	const db = env.DB;
	const voter = url.searchParams.get('voter') ?? '';
	if (!db || !UUID.test(voter)) return json([]);

	const query = (having: string, limit: number) =>
		db
			.prepare(
				`SELECT ground, text, accent FROM votes
				 GROUP BY ground, text, accent
				 HAVING ${having}
				   AND SUM(voter = ?1 AND look = 2 AND created_at > datetime('now', '-90 days')) = 0
				 ORDER BY random() LIMIT ${limit}`
			)
			.bind(voter)
			.all<{ ground: string; text: string; accent: string }>();

	const [liked, disliked] = await Promise.all([
		query('SUM(liked) >= 1 AND SUM(liked) * 2 >= COUNT(*)', 30),
		query('SUM(liked) * 2 < COUNT(*)', 10)
	]);

	// Shuffled together, so the voter can't tell which kind it's dealing.
	const sets = [...liked.results, ...disliked.results]
		.filter((s) => BY_NAME.has(s.ground) && BY_NAME.has(s.text) && BY_NAME.has(s.accent))
		.sort(() => Math.random() - 0.5);

	return json(sets, { headers: { 'cache-control': 'no-store' } });
};
