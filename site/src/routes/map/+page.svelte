<script lang="ts">
	import { onMount } from 'svelte';
	import { COLORS, HUE_SCALES, NEUTRAL_SCALES, contrast, grade, scale, votedPairs, type Color } from '#lib/palette.ts';
	import Funnel from '#lib/Funnel.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	// Every color in kit.css, in the palette's order: hue scales around the
	// spectrum, then the neutrals, each 0–9, then the originals.
	const groups = [
		...[...HUE_SCALES, ...NEUTRAL_SCALES].map((f) => ({ label: f, colors: scale(f) })),
		{ label: 'originals', colors: COLORS.filter((c) => c.family === 'wjerk') }
	];
	const order: Color[] = groups.flatMap((g) => g.colors);
	const N = order.length;

	// Contrast is symmetric, so the grade half of the map is mirrored; votes
	// and the color view aren't, since rows are grounds.
	const ratios = order.map((g) => order.map((c) => contrast(g, c)));

	const votes = $derived(new Map(data.pairs.map((p) => [`${p.ground}|${p.other}`, p])));
	const voteAt = (r: number, c: number) => votes.get(`${order[r].name}|${order[c].name}`);

	// The funnel, over ordered pairs (a ground and a different color on it).
	const counts = $derived(votedPairs(data.pairs));

	let view = $state<'grade' | 'colors'>('grade');
	let sel = $state({ r: order.findIndex((c) => c.name === 'yellow-0'), c: order.findIndex((c) => c.name === 'pink-5') });

	let canvas: HTMLCanvasElement;
	const CELL = 6;
	const GAP = 2; // between scales, so the lattice of steps reads
	const offsets: number[] = [];
	{
		let at = 0;
		for (const g of groups) {
			for (let i = 0; i < g.colors.length; i++) offsets.push(at + i * CELL);
			at += g.colors.length * CELL + GAP;
		}
	}
	const SIZE = offsets[N - 1] + CELL;

	function cellAt(x: number, y: number) {
		const find = (v: number) => {
			for (let i = 0; i < N; i++) if (v >= offsets[i] && v < offsets[i] + CELL) return i;
			return -1;
		};
		return { r: find(y), c: find(x) };
	}

	function draw() {
		if (!canvas) return;
		const css = getComputedStyle(document.documentElement);
		const ink = css.getPropertyValue('--color-text').trim();
		const paper = css.getPropertyValue('--color-bg').trim();
		const accent = css.getPropertyValue('--color-accent').trim();
		const dpr = window.devicePixelRatio || 1;
		canvas.width = SIZE * dpr;
		canvas.height = SIZE * dpr;
		const ctx = canvas.getContext('2d')!;
		ctx.scale(dpr, dpr);
		ctx.fillStyle = paper;
		ctx.fillRect(0, 0, SIZE, SIZE);

		for (let r = 0; r < N; r++)
			for (let c = 0; c < N; c++) {
				const x = offsets[c], y = offsets[r];
				if (r === c) continue;
				const ratio = ratios[r][c];
				if (view === 'colors') {
					if (ratio < 4.5) continue; // only pairs that pass AA
					ctx.fillStyle = order[r].hex;
					ctx.fillRect(x, y, CELL, CELL);
					ctx.fillStyle = order[c].hex;
					ctx.fillRect(x + 2, y + 2, CELL - 4, CELL - 4);
				} else if (ratio >= 3) {
					ctx.globalAlpha = ratio >= 7 ? 1 : ratio >= 4.5 ? 0.55 : 0.18;
					ctx.fillStyle = ink;
					ctx.fillRect(x, y, CELL - 1, CELL - 1);
					ctx.globalAlpha = 1;
				}
				const v = voteAt(r, c);
				if (!v) continue;
				if (v.yes * 2 > v.n) {
					ctx.fillStyle = accent;
					ctx.fillRect(x - 0.5, y - 0.5, CELL, CELL);
					ctx.strokeStyle = paper;
					ctx.lineWidth = 1;
					ctx.strokeRect(x, y, CELL - 1, CELL - 1);
				} else if (v.yes * 2 < v.n) {
					ctx.fillStyle = paper;
					ctx.fillRect(x - 0.5, y - 0.5, CELL, CELL);
					ctx.strokeStyle = ink;
					ctx.lineWidth = 1.25;
					ctx.beginPath();
					ctx.moveTo(x, y); ctx.lineTo(x + CELL - 1, y + CELL - 1);
					ctx.moveTo(x + CELL - 1, y); ctx.lineTo(x, y + CELL - 1);
					ctx.stroke();
				}
			}

		// The selected pair: an ink frame, plus thin guides along its row and column.
		const sx = offsets[sel.c], sy = offsets[sel.r];
		ctx.strokeStyle = ink;
		ctx.lineWidth = 1;
		ctx.globalAlpha = 0.35;
		ctx.strokeRect(0.5, sy - 0.5, SIZE - 1, CELL + 1);
		ctx.strokeRect(sx - 0.5, 0.5, CELL + 1, SIZE - 1);
		ctx.globalAlpha = 1;
		ctx.lineWidth = 2;
		ctx.strokeRect(sx - 2, sy - 2, CELL + 3, CELL + 3);
	}

	function pick(e: PointerEvent) {
		const rect = canvas.getBoundingClientRect();
		const k = SIZE / rect.width;
		const hit = cellAt((e.clientX - rect.left) * k, (e.clientY - rect.top) * k);
		if (hit.r >= 0 && hit.c >= 0 && hit.r !== hit.c) sel = hit;
	}

	function onkey(e: KeyboardEvent) {
		const step = e.shiftKey ? 10 : 1;
		const move: Record<string, [number, number]> = {
			ArrowUp: [-step, 0], ArrowDown: [step, 0], ArrowLeft: [0, -step], ArrowRight: [0, step]
		};
		const m = move[e.key];
		if (!m) return;
		e.preventDefault();
		const r = Math.min(N - 1, Math.max(0, sel.r + m[0]));
		const c = Math.min(N - 1, Math.max(0, sel.c + m[1]));
		sel = { r, c: r === c ? Math.min(N - 1, c + (m[1] < 0 ? -1 : 1)) : c };
	}

	$effect(() => {
		void view; void sel;
		draw();
	});

	onMount(() => {
		const dark = matchMedia('(prefers-color-scheme: dark)');
		const more = matchMedia('(prefers-contrast: more)');
		dark.addEventListener('change', draw);
		more.addEventListener('change', draw);
		draw();
		return () => {
			dark.removeEventListener('change', draw);
			more.removeEventListener('change', draw);
		};
	});

	const g = $derived(order[sel.r]);
	const f = $derived(order[sel.c]);
	const ratio = $derived(ratios[sel.r][sel.c]);
	const vote = $derived(voteAt(sel.r, sel.c));
	// Voted sets this pair was in, as text or accent on this ground, best first.
	const setsWith = $derived(
		data.sets
			.filter((x) => x.ground === g.name && (x.text === f.name || x.accent === f.name))
			.sort((x, y) => y.yes / y.n - x.yes / x.n || y.n - x.n)
			.slice(0, 4)
	);
</script>

<svelte:head>
	<title>Map — Wjavelength</title>
</svelte:head>

<h1>Every pairing</h1>
<p class="lede">
	Every color in <code>kit.css</code> set on every other one. Rows are grounds, columns are the
	color on them. Readable is the floor; the votes are about what's good.
</p>

<Funnel {...counts} />

<div class="controls" role="radiogroup" aria-label="View">
	<label><input type="radio" bind:group={view} value="grade" /> Grade</label>
	<label><input type="radio" bind:group={view} value="colors" /> Colors</label>
</div>

<ul class="legend">
	{#if view === 'grade'}
		<li><span class="key aaa"></span>AAA, 7:1 and up</li>
		<li><span class="key aa"></span>AA, 4.5:1</li>
		<li><span class="key large"></span>Large type only, 3:1</li>
		<li><span class="key fail"></span>Fails</li>
	{:else}
		<li>Each cell: the ground, with the color on it in the middle. Only pairs that pass AA.</li>
	{/if}
	<li><span class="key liked"></span>Voted liked</li>
	<li><span class="key turned">×</span>Voted down</li>
</ul>

<!-- The selected pair, kept in view while the map scrolls under it. -->
<section class="readout" aria-live="polite" aria-label="Selected pair">
	<div class="sample" style="background: {g.hex}; color: {f.hex}" aria-hidden="true">Aa</div>
	<div>
		<p class="mono">{f.name} <span class="muted">{f.hex}</span> on {g.name} <span class="muted">{g.hex}</span></p>
		<p>
			<span class="mono">{ratio.toFixed(2)}:1</span>
			<span class="badge" data-grade={grade(ratio)}>{grade(ratio)}</span>
			{#if vote}· {vote.yes} of {vote.n} yes{:else}· No votes yet{/if}
		</p>
		{#if setsWith.length}
			<p class="in-sets">
				In:
				{#each setsWith as x, i}{#if i}, {/if}<a href="/set/{x.ground}/{x.text}/{x.accent}"
						>{x.text === f.name ? `text, with ${x.accent}` : `accent, with ${x.text}`}</a
					> ({x.yes}/{x.n}){/each}
			</p>
		{/if}
	</div>
</section>

<div class="scroller">
	<canvas
		bind:this={canvas}
		style="width: {SIZE}px; height: {SIZE}px"
		tabindex="0"
		aria-label="Map of every color pair. Arrow keys move the selection; Shift moves ten. The selected pair is described above."
		onpointerdown={pick}
		onkeydown={onkey}
	></canvas>
</div>

<section class="section">
	<h2>Reading it</h2>
	<p>
		The grid of squares is the kit's shared lightness steps at work: whatever the hues, steps 0–1
		against 7–9 always pass AAA, so every scale against every other repeats the same pattern. The
		votes sit inside the passing cells, and they're what tell a usable pair from a good one.
	</p>
	<p class="muted">
		Pink and crosses count every set the pair appeared in, as text or accent. A ground with its
		text and a ground with its accent are both pairs.
	</p>
</section>

<style>
	.controls {
		display: flex;
		gap: 1.5rem;
		margin-bottom: 0.75rem;
	}

	.controls label {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 2.75rem;
		cursor: pointer;
	}

	.legend {
		list-style: none;
		margin: 0 0 1.5rem;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.375rem 1.5rem;
		font-size: var(--text-sm);
		line-height: var(--leading-sm);
	}

	.legend li {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	.key {
		display: inline-grid;
		place-items: center;
		width: 0.75rem;
		height: 0.75rem;
		border: 1px solid var(--color-border);
		font-size: 0.75rem;
		line-height: 1;
	}

	.key.aaa { background: var(--color-text); }
	.key.aa { background: color-mix(in srgb, var(--color-text) 55%, var(--color-bg)); }
	.key.large { background: color-mix(in srgb, var(--color-text) 18%, var(--color-bg)); }
	.key.liked { background: var(--color-accent); }

	.readout {
		position: sticky;
		top: 0;
		z-index: 1;
		display: flex;
		align-items: center;
		gap: 1rem;
		padding: 0.75rem 0;
		background: var(--color-bg);
		border-bottom: 1px solid var(--color-border);
		margin-bottom: 0.75rem;
	}

	.readout p {
		margin: 0;
	}

	.in-sets {
		font-size: var(--text-sm);
		line-height: var(--leading-sm);
	}

	.sample {
		flex: none;
		display: grid;
		place-items: center;
		width: 4.5rem;
		height: 4.5rem;
		border: 1px solid var(--color-border);
		font-weight: bold;
		font-size: var(--text-2xl);
		line-height: var(--leading-2xl);
	}

	/* The map scrolls sideways on narrow screens rather than shrinking past
	   the point where a cell can be tapped. */
	.scroller {
		max-width: 100%;
		width: fit-content;
		overflow: auto;
		border: 1px solid var(--color-border);
	}

	canvas {
		display: block;
		cursor: crosshair;
		touch-action: manipulation;
	}
</style>
