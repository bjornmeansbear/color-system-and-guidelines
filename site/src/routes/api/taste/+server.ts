import { json } from '@sveltejs/kit';
import { env } from 'cloudflare:workers';
import type { Taste } from '#lib/palette.ts';
import { readTaste } from '#lib/server/taste.ts';
import type { RequestHandler } from './$types';

export const prerender = false;

/** Votes rolled up to scale pairings, for the voter's curated dealing. */
export const GET: RequestHandler = async () => {
	const taste: Taste = env.DB ? await readTaste(env.DB) : { accent: {}, text: {} };
	return json(taste, { headers: { 'cache-control': 'public, max-age=300' } });
};
