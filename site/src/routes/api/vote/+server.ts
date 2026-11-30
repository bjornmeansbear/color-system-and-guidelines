import { json } from '@sveltejs/kit';
import { env } from 'cloudflare:workers';
import { BY_NAME, validTrio } from '#lib/palette.ts';
import type { RequestHandler } from './$types';

export const prerender = false;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// trady.ookb.co votes on its color kits from another origin. Local servers
// are allowed too, so trady can be tested with `python3 -m http.server`.
const SOURCES = ['wjavelength', 'trady'] as const;
const OTHER_ORIGINS = /^(https:\/\/trady\.ookb\.co|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?)$/;

function cors(request: Request): Record<string, string> {
	const origin = request.headers.get('origin') ?? '';
	if (!OTHER_ORIGINS.test(origin)) return {};
	return {
		'access-control-allow-origin': origin,
		'access-control-allow-methods': 'POST, OPTIONS',
		'access-control-allow-headers': 'content-type',
		'access-control-max-age': '86400',
		vary: 'origin'
	};
}

export const OPTIONS: RequestHandler = ({ request }) => new Response(null, { status: 204, headers: cors(request) });

export const POST: RequestHandler = async ({ request }) => {
	const headers = cors(request);
	const fail = (status: number, message: string) => json({ message }, { status, headers });

	const db = env.DB;
	if (!db) return fail(503, 'No database connected');

	let body: Record<string, unknown>;
	try {
		body = await request.json();
	} catch {
		return fail(400, 'Expected JSON');
	}

	const { ground, text, accent, liked, voter } = body;
	const look = body.look ?? 1;
	const source = body.source ?? 'wjavelength';
	const g = BY_NAME.get(String(ground));
	const t = BY_NAME.get(String(text));
	const a = BY_NAME.get(String(accent));

	// Only sets the voter could actually have shown are counted.
	if (!g || !t || !a || !validTrio({ ground: g, text: t, accent: a })) {
		return fail(400, 'Not a set the voter makes');
	}
	if (typeof liked !== 'boolean') return fail(400, 'liked must be true or false');
	if (typeof voter !== 'string' || !UUID.test(voter)) return fail(400, 'Bad voter id');
	if (look !== 1 && look !== 2) return fail(400, 'look must be 1 or 2');
	if (!SOURCES.includes(source as (typeof SOURCES)[number])) return fail(400, 'Unknown source');

	// One vote per person per set per look: voting again within a look replaces it.
	await db
		.prepare(
			`INSERT INTO votes (ground, text, accent, liked, voter, look, source) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
			 ON CONFLICT (voter, ground, text, accent, look)
			 DO UPDATE SET liked = excluded.liked, source = excluded.source, created_at = datetime('now')`
		)
		.bind(g.name, t.name, a.name, liked ? 1 : 0, voter, look, source)
		.run();

	return json({ ok: true }, { headers });
};
