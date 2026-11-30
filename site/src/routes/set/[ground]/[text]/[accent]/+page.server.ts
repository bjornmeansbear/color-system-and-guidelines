import { error } from '@sveltejs/kit';
import { env } from 'cloudflare:workers';
import { BY_NAME, PICKS, validTrio } from '#lib/palette.ts';
import { TRADY_BY_KEY, setKey } from '#lib/trady-kits.ts';
import type { PageServerLoad } from './$types';

export const prerender = false;

/**
 * One set, findable by its three tokens: everything the votes say about it.
 * The tokens are the set's ID; a picked set also has a name.
 */
export const load: PageServerLoad = async ({ params }) => {
	const { ground, text, accent } = params;
	const [g, t, a] = [ground, text, accent].map((n) => BY_NAME.get(n));
	if (!g || !t || !a) error(404, 'No such colors in kit.css');

	const key = setKey({ ground, text, accent });
	const pick = PICKS.find((p) => setKey(p) === key)?.name ?? null;
	const kit = TRADY_BY_KEY.get(key) ?? null;
	const voteable = validTrio({ ground: g, text: t, accent: a });

	const empty = { votes: { n: 0, yes: 0, second: 0, trady: 0 }, months: [], pairs: { text: null, accent: null } };
	if (!env.DB) return { ground, text, accent, pick, kit, voteable, ...empty };

	const [votes, months, textPair, accentPair] = await Promise.all([
		env.DB.prepare(
			`SELECT COUNT(*) AS n, COALESCE(SUM(liked), 0) AS yes, COALESCE(SUM(look = 2), 0) AS second,
			        COALESCE(SUM(source = 'trady'), 0) AS trady
			 FROM votes WHERE ground = ?1 AND text = ?2 AND accent = ?3`
		)
			.bind(ground, text, accent)
			.first<{ n: number; yes: number; second: number; trady: number }>(),
		env.DB.prepare(
			`SELECT substr(created_at, 1, 7) AS month, COUNT(*) AS n, SUM(liked) AS yes
			 FROM votes WHERE ground = ?1 AND text = ?2 AND accent = ?3 GROUP BY month ORDER BY month`
		)
			.bind(ground, text, accent)
			.all<{ month: string; n: number; yes: number }>(),
		// The set's two pairs, across every set they appeared in.
		env.DB.prepare(
			`SELECT COUNT(*) AS n, COALESCE(SUM(liked), 0) AS yes FROM votes WHERE ground = ?1 AND (text = ?2 OR accent = ?2)`
		)
			.bind(ground, text)
			.first<{ n: number; yes: number }>(),
		env.DB.prepare(
			`SELECT COUNT(*) AS n, COALESCE(SUM(liked), 0) AS yes FROM votes WHERE ground = ?1 AND (text = ?2 OR accent = ?2)`
		)
			.bind(ground, accent)
			.first<{ n: number; yes: number }>()
	]);

	return {
		ground,
		text,
		accent,
		pick,
		kit,
		voteable,
		votes: votes ?? empty.votes,
		months: months.results,
		pairs: { text: textPair, accent: accentPair }
	};
};
