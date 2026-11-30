import { json } from '@sveltejs/kit';
import { env } from 'cloudflare:workers';
import { BY_NAME, PICKS, contrast, informedTrio, isDark, randomTrio, type Trio } from '#lib/palette.ts';
import { TRADY_KITS, setKey } from '#lib/trady-kits.ts';
import { readTaste } from '#lib/server/taste.ts';
import type { RequestHandler } from './$types';

export const prerender = false;

// trady.ookb.co asks for its color sets here. Same origins as /api/vote.
const OTHER_ORIGINS = /^(https:\/\/trady\.ookb\.co|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?)$/;

type Kind = 'kit' | 'waiting' | 'fresh';
interface Dealt {
	ground: string;
	text: string;
	accent: string;
	dark: boolean;
	kind: Kind;
}

const pick = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)];

/**
 * A batch of sets for trady, mixed so its visitors help curate:
 *   about half   trady's own kits and the picked sets (the trusted ones;
 *                a no on them still counts)
 *   about a quarter  sets liked once and waiting on another vote
 *   about a quarter  fresh sets, drawn toward pairings people have liked
 * ?dark=1 keeps to dark grounds (the visitor's system is in dark mode);
 * ?aaa=1 keeps to sets whose text and accent both reach 7:1 ("increase
 * contrast"). Shuffled, so a visitor can't tell which kind is up.
 */
export const GET: RequestHandler = async ({ request, url }) => {
	const origin = request.headers.get('origin') ?? '';
	const headers: Record<string, string> = { 'cache-control': 'no-store', vary: 'origin' };
	if (OTHER_ORIGINS.test(origin)) headers['access-control-allow-origin'] = origin;

	const n = Math.min(40, Math.max(4, Number(url.searchParams.get('n')) || 16));
	const wantDark = url.searchParams.get('dark') === '1';
	const wantAAA = url.searchParams.get('aaa') === '1';

	const fits = (t: Trio) =>
		(!wantDark || isDark(t.ground)) &&
		(!wantAAA || (contrast(t.text, t.ground) >= 7 && contrast(t.accent, t.ground) >= 7));
	const toTrio = (s: { ground: string; text: string; accent: string }): Trio | null => {
		const [ground, text, accent] = [s.ground, s.text, s.accent].map((x) => BY_NAME.get(x));
		return ground && text && accent ? { ground, text, accent } : null;
	};

	// Trusted: trady's kits plus the picked sets, once each.
	const trusted = new Map<string, Trio>();
	for (const s of [...TRADY_KITS, ...PICKS]) {
		const t = toTrio(s);
		if (t && fits(t)) trusted.set(setKey(s), t);
	}

	let waiting: Trio[] = [];
	let taste = null;
	if (env.DB) {
		const [rows, t] = await Promise.all([
			env.DB.prepare(
				`SELECT ground, text, accent FROM votes GROUP BY ground, text, accent
				 HAVING SUM(liked) >= 1 AND SUM(liked) * 2 >= COUNT(*) AND NOT (SUM(liked) >= 2 AND SUM(liked) * 4 >= COUNT(*) * 3)
				 ORDER BY random() LIMIT 200`
			).all<{ ground: string; text: string; accent: string }>(),
			readTaste(env.DB)
		]);
		waiting = rows.results.map(toTrio).filter((t): t is Trio => !!t && fits(t));
		taste = t;
	}

	// A fresh set that fits the visitor's settings; with few dark or AAA
	// sets around, keep drawing until one fits.
	const fresh = (): Trio | null => {
		for (let i = 0; i < 400; i++) {
			const t = taste ? informedTrio(taste) : randomTrio();
			if (fits(t)) return t;
		}
		return null;
	};

	const trustedList = [...trusted.values()];
	const out: (Dealt | null)[] = [];
	const deal = (t: Trio | null | undefined, kind: Kind) =>
		t ? out.push({ ground: t.ground.name, text: t.text.name, accent: t.accent.name, dark: isDark(t.ground), kind }) : null;

	for (let i = 0; i < n; i++) {
		const slot = i % 4; // 0, 1: trusted · 2: waiting · 3: fresh
		if (slot === 2 && waiting.length) deal(waiting.splice(Math.floor(Math.random() * waiting.length), 1)[0], 'waiting');
		else if (slot === 3 || (slot === 2 && !waiting.length)) deal(fresh() ?? (trustedList.length ? pick(trustedList) : null), 'fresh');
		else if (trustedList.length) deal(pick(trustedList), 'kit');
		else deal(fresh(), 'fresh');
	}

	const sets = (out.filter(Boolean) as Dealt[]).sort(() => Math.random() - 0.5);
	return json(sets, { headers });
};
