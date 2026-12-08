import { json } from '@sveltejs/kit';
import { env } from 'cloudflare:workers';
import { PICKS, ROUNDS } from '#lib/ab.ts';
import type { RequestHandler } from './$types';

export const prerender = false;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ID = /^[a-z0-9]{6,24}$/;

/** Every vote in a round, each marked as yours or not; voter ids stay here. */
export const GET: RequestHandler = async ({ url }) => {
	const round = Number(url.searchParams.get('round'));
	const voter = url.searchParams.get('voter') ?? '';
	if (!ROUNDS.has(round) || !env.DB) return json([]);
	const { results } = await env.DB.prepare('SELECT id, a, b, pick, voter FROM ab_votes WHERE round = ?1 ORDER BY created_at')
		.bind(round)
		.all<{ id: string; a: string; b: string; pick: string; voter: string }>();
	return json(results.map(({ voter: v, ...r }) => ({ ...r, mine: v === voter })), { headers: { 'cache-control': 'no-store' } });
};

async function read(request: Request) {
	try {
		return (await request.json()) as Record<string, unknown>;
	} catch {
		return null;
	}
}

export const POST: RequestHandler = async ({ request }) => {
	if (!env.DB) return json({ message: 'No database connected' }, { status: 503 });
	const b = await read(request);
	if (!b) return json({ message: 'Expected JSON' }, { status: 400 });
	const sets = ROUNDS.get(Number(b.round));
	const names = new Set(sets?.map((s) => s.name));
	// Only pairs the page could have shown are counted.
	if (!sets || !names.has(String(b.a)) || !names.has(String(b.b)) || b.a === b.b)
		return json({ message: 'Not a pair from that round' }, { status: 400 });
	if (!PICKS.includes(b.pick as (typeof PICKS)[number])) return json({ message: 'Bad pick' }, { status: 400 });
	if (typeof b.voter !== 'string' || !UUID.test(b.voter)) return json({ message: 'Bad voter id' }, { status: 400 });
	if (typeof b.id !== 'string' || !ID.test(b.id)) return json({ message: 'Bad id' }, { status: 400 });
	await env.DB.prepare('INSERT OR IGNORE INTO ab_votes (id, round, a, b, pick, voter) VALUES (?1, ?2, ?3, ?4, ?5, ?6)')
		.bind(b.id, Number(b.round), b.a, b.b, b.pick, b.voter)
		.run();
	return json({ ok: true });
};

/** Undo: a voter can take back only their own vote. */
export const DELETE: RequestHandler = async ({ request }) => {
	if (!env.DB) return json({ message: 'No database connected' }, { status: 503 });
	const b = await read(request);
	if (!b || typeof b.id !== 'string' || typeof b.voter !== 'string') return json({ message: 'Expected id and voter' }, { status: 400 });
	await env.DB.prepare('DELETE FROM ab_votes WHERE id = ?1 AND voter = ?2').bind(b.id, b.voter).run();
	return json({ ok: true });
};
