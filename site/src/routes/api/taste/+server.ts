import { json } from '@sveltejs/kit';
import { env } from 'cloudflare:workers';
import { familyOf, type Taste } from '#lib/palette.ts';
import type { RequestHandler } from './$types';

export const prerender = false;

// Taste drifts, so older votes count for less: a vote's weight halves every
// 180 days. The results page still shows every vote at full weight.
const HALF_LIFE_DAYS = 180;
const DAY = 86_400_000;

/** Votes rolled up to scale pairings, for the voter's informed dealing. */
export const GET: RequestHandler = async () => {
	const taste: Taste = { accent: {}, text: {} };
	const db = env.DB;
	if (!db) return json(taste);

	const { results } = await db
		.prepare('SELECT ground, text, accent, liked, created_at FROM votes')
		.all<{ ground: string; text: string; accent: string; liked: number; created_at: string }>();

	const now = Date.now();
	const add = (role: 'accent' | 'text', other: string, ground: string, liked: number, w: number) => {
		const t = (taste[role][`${familyOf(other)}|${familyOf(ground)}`] ??= [0, 0]);
		t[0] += liked * w;
		t[1] += w;
	};
	for (const v of results) {
		const age = (now - Date.parse(v.created_at.replace(' ', 'T') + 'Z')) / DAY;
		const w = 0.5 ** (Math.max(0, age) / HALF_LIFE_DAYS);
		add('accent', v.accent, v.ground, v.liked, w);
		add('text', v.text, v.ground, v.liked, w);
	}
	return json(taste, { headers: { 'cache-control': 'public, max-age=300' } });
};
