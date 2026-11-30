<script lang="ts">
	import { onMount } from 'svelte';
	import { invalidateAll } from '$app/navigation';
	import { BY_NAME, contrast, grade } from '#lib/palette.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const g = $derived(BY_NAME.get(data.ground)!);
	const t = $derived(BY_NAME.get(data.text)!);
	const a = $derived(BY_NAME.get(data.accent)!);
	const rt = $derived(contrast(t, g));
	const ra = $derived(contrast(a, g));
	const ta = $derived(contrast(a, t));
	const id = $derived(`${data.ground} · ${data.text} · ${data.accent}`);
	const title = $derived(data.pick ?? id);

	const pct = (x: number) => `${Math.round(x * 100)}%`;
	const share = (r: { n: number; yes: number } | null) => (r && r.n ? `${r.yes} of ${r.n} yes (${pct(r.yes / r.n)})` : 'No votes yet');

	const tokens = $derived(
		`--color-bg: var(--${data.ground});\n--color-text: var(--${data.text});\n--color-accent: var(--${data.accent});`
	);
	// Voting right here, the same as in the voter: one vote per browser per
	// set, and voting again changes the answer. This browser's answers are
	// remembered so the page can show which one it gave.
	let voter = '';
	let mine = $state<boolean | null>(null);
	let voteNote = $state('');
	const setId = $derived(`${data.ground}|${data.text}|${data.accent}`);

	function stored(): Record<string, boolean> {
		try {
			return JSON.parse(localStorage.getItem('wjavelength-set-votes') ?? '{}');
		} catch {
			return {};
		}
	}

	onMount(() => {
		try {
			voter = localStorage.getItem('wjavelength-voter') ?? '';
			if (!voter) {
				voter = crypto.randomUUID();
				localStorage.setItem('wjavelength-voter', voter);
			}
		} catch {
			voter = crypto.randomUUID();
		}
		mine = stored()[setId] ?? null;
	});

	async function vote(liked: boolean) {
		mine = liked;
		try {
			const all = stored();
			all[setId] = liked;
			localStorage.setItem('wjavelength-set-votes', JSON.stringify(all));
		} catch {
			// not remembered; the vote still counts
		}
		try {
			const res = await fetch('/api/vote', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({ ground: data.ground, text: data.text, accent: data.accent, liked, voter })
			});
			voteNote = res.ok ? `Saved: ${liked ? 'yes' : 'no'}.` : "That vote didn't save.";
			if (res.ok) await invalidateAll();
		} catch {
			voteNote = "That vote didn't save. Are you offline?";
		}
	}

	let copied = $state('');
	async function copy(value: string, label: string) {
		try {
			await navigator.clipboard.writeText(value);
			copied = `Copied ${label}.`;
		} catch {
			copied = `The browser blocked copying. The ${label} are shown on the page.`;
		}
	}
</script>

<svelte:head>
	<title>{title} — Wjavelength</title>
</svelte:head>

<p class="crumb"><a href="/results">Results</a></p>
<h1>{#if data.pick}{data.pick}{:else}<span class="mono-title">{id}</span>{/if}</h1>
{#if data.pick}<p class="mono">{id}</p>{/if}
<p class="flags">
	{#if data.pick}<span class="use-this">Use this</span>{/if}
	{#if data.kit}<span class="badge">trady kit: {data.kit}</span>{/if}
	{#if !data.voteable}<span class="badge">The voter doesn't deal this set</span>{/if}
</p>

<!-- The set as the voter shows it. -->
<section class="poster" style="background: {g.hex}; color: {t.hex}" aria-label="The set">
	<p class="line">
		To really appreciate design you
		<em style="color: {a.hex}">look at the colors together.</em>
	</p>
	<p class="body">
		Body text in the same ink, at the size people actually read. A
		<span class="link" style="color: {a.hex}">link in the accent</span>
		sits in the middle of it.
	</p>
</section>

<div class="two">
	<section class="section">
		<h2>Colors</h2>
		<table>
			<caption class="visually-hidden">The three colors and their contrast</caption>
			<tbody>
				{#each [['Ground', g, null], ['Text', t, rt], ['Accent', a, ra]] as const as [role, c, r]}
					<tr>
						<th scope="row">{role}</th>
						<td>
							<span class="chip" style="background: {c.hex}" aria-hidden="true"></span>
							<span class="mono">{c.name} <span class="muted">{c.hex}</span></span>
						</td>
						<td class="num">
							{#if r}<span class="mono">{r.toFixed(2)}:1</span>
								<span class="badge" data-grade={grade(r)}>{grade(r)}</span>{/if}
						</td>
					</tr>
				{/each}
				<tr>
					<th scope="row">Accent on text</th>
					<td class="muted">How far apart the two inks read</td>
					<td class="num"><span class="mono">{ta.toFixed(2)}:1</span></td>
				</tr>
			</tbody>
		</table>
		<p class="actions">
			<button type="button" class="copy" onclick={() => copy(tokens, 'tokens')}>Copy tokens</button>
			{#if data.pick}
				<button type="button" class="copy" onclick={() => copy(`data-set="${data.pick}"`, 'data-set')}
					>Copy <code>data-set="{data.pick}"</code></button
				>
			{/if}
		</p>
		<p class="visually-hidden" aria-live="polite">{copied}</p>
	</section>

	<section class="section">
		<h2>Votes</h2>
		{#if data.voteable}
			<div class="vote" role="group" aria-labelledby="vote-q">
				<p id="vote-q">Do you like this set?</p>
				<div class="answers">
					<button type="button" class="btn" aria-pressed={mine === true} onclick={() => vote(true)}>Yes</button>
					<button type="button" class="btn" aria-pressed={mine === false} onclick={() => vote(false)}>No</button>
				</div>
				<p class="muted note" aria-live="polite">
					{voteNote || (mine === null ? 'Counts like a vote in the voter.' : `You said ${mine ? 'yes' : 'no'}. Voting again changes it.`)}
				</p>
			</div>
		{:else}
			<p class="muted">The voter doesn't deal this set, so it can't be voted on.</p>
		{/if}
		<p class="big">{share(data.votes)}</p>
		{#if data.votes.n}
			<p class="muted">
				{data.votes.second} on a second look, {data.votes.trady} from trady.
			</p>
		{/if}
		<h3>Its pairs, across every set</h3>
		<p>Text on ground: {share(data.pairs.text)}</p>
		<p>Accent on ground: {share(data.pairs.accent)}</p>
		{#if data.months.length}
			<h3>Over time</h3>
			<table>
				<caption class="visually-hidden">Votes by month</caption>
				<thead><tr><th scope="col">Month</th><th scope="col">Yes</th><th scope="col">Votes</th></tr></thead>
				<tbody>
					{#each data.months as m}
						<tr>
							<th scope="row" class="mono">{m.month}</th>
							<td>
								<span class="share">
									<span class="track" aria-hidden="true"><span class="bar" style="width: {pct(m.yes / m.n)}"></span></span>
									<span class="num">{pct(m.yes / m.n)}</span>
								</span>
							</td>
							<td class="num">{m.n}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		{/if}
	</section>
</div>

<style>
	.crumb {
		margin: 0;
		font-size: var(--text-sm);
		line-height: var(--leading-sm);
	}

	.mono-title {
		font-family: var(--font-mono);
		font-size: var(--text-xl);
		line-height: var(--leading-xl);
		overflow-wrap: anywhere;
	}

	.flags {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem;
		min-height: 1.5rem;
	}

	/* The stamp, as on the results page. */
	.use-this {
		display: inline-block;
		font-family: 'Basteleur', var(--font-display);
		font-weight: bold;
		font-size: var(--text-sm);
		line-height: 1;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		padding: 0.375rem 0.5rem 0.25rem;
		background: var(--color-text);
		color: var(--color-bg);
		outline: 2px solid var(--color-text);
		outline-offset: 2px;
		transform: rotate(8deg);
	}

	.poster {
		border: 2px solid var(--color-border);
		padding: 1.5rem;
		margin-top: 1.5rem;
		min-height: max(18rem, 45svh);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.5rem;
	}

	@media (min-width: 40rem) {
		.poster {
			padding: 3rem;
		}
	}

	.line {
		font-family: 'Basteleur', var(--font-display);
		font-weight: bold;
		font-size: clamp(2.25rem, 0.75rem + 5vw, 5rem);
		line-height: 1.1;
		margin: 0;
		max-width: none;
		text-wrap: balance;
	}

	.line em {
		display: block;
		font-style: normal;
	}

	.body {
		margin: 0;
	}

	.link {
		text-decoration: underline;
		text-decoration-thickness: 2px;
		text-underline-offset: 0.2em;
	}

	.two {
		display: flex;
		flex-wrap: wrap;
		gap: 0 2rem;
	}

	.two > section {
		flex: 1 1 24rem;
		min-width: 0;
	}

	h3 {
		font-size: var(--text-md);
		line-height: var(--leading-md);
		margin: 1.5rem 0 0.5rem;
	}

	.vote {
		border: 2px solid var(--color-border);
		padding: 1rem;
		margin-bottom: 1.5rem;
	}

	.vote p {
		margin: 0;
	}

	#vote-q {
		font-weight: bold;
		margin-bottom: 0.75rem;
	}

	.answers {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.75rem;
	}

	.answers .btn {
		min-height: 2.75rem;
		font-weight: bold;
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}

	/* This browser's answer, filled with ink like any pressed button. */
	.answers .btn[aria-pressed='true'] {
		background: var(--color-text);
		color: var(--color-bg);
	}

	.vote .note {
		margin-top: 0.75rem;
		font-size: var(--text-sm);
		line-height: var(--leading-sm);
	}

	.big {
		font-size: var(--text-xl);
		line-height: var(--leading-xl);
		margin: 0;
	}

	table {
		width: 100%;
		border-collapse: collapse;
		font-variant-numeric: tabular-nums;
	}

	th,
	td {
		text-align: left;
		padding: 0.375rem 0.5rem 0.375rem 0;
		border-bottom: 1px solid var(--color-border);
		font-size: var(--text-sm);
		line-height: var(--leading-sm);
		vertical-align: baseline;
	}

	tbody th {
		font-weight: normal;
	}

	td.num {
		text-align: right;
		white-space: nowrap;
	}

	.chip {
		display: inline-block;
		width: 0.75rem;
		height: 0.75rem;
		border: 1px solid var(--color-border);
		margin-right: 0.375rem;
		vertical-align: -0.05rem;
	}

	.share {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.track {
		flex: 1;
		height: 0.75rem;
		border: 1px solid var(--color-border);
	}

	.bar {
		display: block;
		height: 100%;
		background: var(--color-text);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0 1.5rem;
	}

	.copy {
		font: inherit;
		background: none;
		border: 0;
		color: var(--color-text);
		text-decoration: underline;
		text-decoration-color: var(--color-accent);
		text-decoration-thickness: 2px;
		text-underline-offset: 0.2em;
		min-height: 2.75rem;
		padding: 0;
		cursor: copy;
	}

	@media (hover: hover) {
		.copy:hover {
			background: var(--color-accent);
			color: var(--color-bg);
			text-decoration: none;
		}
	}
</style>
