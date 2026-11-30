<script lang="ts">
	import { BY_NAME, contrast, grade } from '#lib/palette.ts';
	import Funnel from '#lib/Funnel.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	type SetRow = {
		ground: string;
		text: string;
		accent: string;
		n: number;
		yes: number;
		kit?: string | null;
		pick?: string | null;
	};

	const pct = (x: number) => `${Math.round(x * 100)}%`;
	const color = (name: string) => BY_NAME.get(name)!;

	// What a project pastes in: the kit's own role tokens, pointed at the set.
	const tokens = (s: SetRow) =>
		`--color-bg: var(--${s.ground});\n--color-text: var(--${s.text});\n--color-accent: var(--${s.accent});`;

	let copied = $state('');
	async function copy(s: SetRow) {
		const label = s.kit ? `the ${s.kit} kit` : `${s.ground} · ${s.text} · ${s.accent}`;
		try {
			await navigator.clipboard.writeText(tokens(s));
			copied = `Copied the tokens for ${label}.`;
		} catch {
			copied = `The browser blocked copying. The tokens for ${label} are on the card.`;
		}
	}

	async function copyUse(name: string) {
		const value = `data-set="${name}"`;
		try {
			await navigator.clipboard.writeText(value);
			copied = `Copied ${value}.`;
		} catch {
			copied = `The browser blocked copying. It's ${value}.`;
		}
	}

	const tally = (s: SetRow) => (s.n ? `${s.yes} of ${s.n} yes` : 'No votes yet');
</script>

<svelte:head>
	<title>Results — Wjavelength</title>
</svelte:head>

<h1>Results</h1>

{#snippet setCard(s: SetRow, heading?: string)}
	{@const g = color(s.ground)}
	{@const t = color(s.text)}
	{@const a = color(s.accent)}
	{@const rt = contrast(t, g)}
	{@const ra = contrast(a, g)}
	<li class="set" class:picked={!!s.pick}>
		{#if heading}<h3>{heading}</h3>{/if}
		{#if s.pick}<span class="use-this">Use this</span>{/if}
		<div class="mini" style="background: {g.hex}; color: {t.hex}" aria-hidden="true">
			<span class="aa">Aa</span>
			<span class="line">Text with a <u style="text-decoration-color: {a.hex}; color: {a.hex}">link</u></span>
		</div>
		<dl class="roles">
			{#each [['Ground', g, null], ['Text', t, rt], ['Accent', a, ra]] as const as [role, c, ratio]}
				<div>
					<dt>{role}</dt>
					<dd>
						<span class="chip" style="background: {c.hex}" aria-hidden="true"></span>
						<span class="mono id">{c.name} <span class="muted">{c.hex}</span></span>
						{#if ratio}
							<span class="ratio"
								><span class="mono">{ratio.toFixed(1)}:1</span>
								<span class="badge" data-grade={grade(ratio)}>{grade(ratio)}</span></span
							>
						{/if}
					</dd>
				</div>
			{/each}
		</dl>
		{#if s.pick}
			<p class="foot use">
				<code>data-set="{s.pick}"</code>
				<button type="button" class="copy" onclick={() => copyUse(s.pick!)}>Copy</button>
			</p>
		{/if}
		<p class="foot">
			<span>{tally(s)} · <a href="/set/{s.ground}/{s.text}/{s.accent}">Open</a></span>
			<button type="button" class="copy" onclick={() => copy(s)}>Copy tokens</button>
		</p>
	</li>
{/snippet}

{#snippet pairTable(rows: typeof data.accentPairs, role: string, caption: string)}
	<table>
		<caption class="visually-hidden">{caption}</caption>
		<thead>
			<tr><th scope="col">{role} on ground</th><th scope="col">Yes</th><th scope="col">Votes</th></tr>
		</thead>
		<tbody>
			{#each rows as r}
				{@const g = color(r.ground)}
				{@const o = color(r.other)}
				<tr>
					<th scope="row">
						<span class="pair" style="background: {g.hex}; color: {o.hex}" aria-hidden="true">Aa</span>
						<span class="mono">{o.name} on {g.name}</span>
						<span class="mono muted">{r.ratio.toFixed(1)}:1</span>
					</th>
					<td>
						<span class="share">
							<span class="track" aria-hidden="true"><span class="bar" style="width: {pct(r.share)}"></span></span>
							<span class="num">{pct(r.share)}</span>
						</span>
					</td>
					<td class="num">{r.n}</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/snippet}

{#snippet bars(rows: typeof data.scaleTop, caption: string, head = 'Accent scale on ground scale')}
	<table>
		<caption class="visually-hidden">{caption}</caption>
		<thead>
			<tr><th scope="col">{head}</th><th scope="col">Yes</th><th scope="col">Votes</th></tr>
		</thead>
		<tbody>
			{#each rows as r}
				<tr>
					<th scope="row" class="mono">{r.key}</th>
					<td>
						<span class="share">
							<span class="track" aria-hidden="true"><span class="bar" style="width: {pct(r.share)}"></span></span>
							<span class="num">{pct(r.share)}</span>
						</span>
					</td>
					<td class="num">{r.n}</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/snippet}

{#if !data.connected}
	<p class="lede">The vote database isn't connected here, so there's nothing to show yet.</p>
{:else if data.totals.votes === 0}
	<p class="lede">No votes yet. <a href="/vote">Be the first.</a></p>
{:else}
	<p class="lede">
		{data.totals.votes.toLocaleString()} votes from {data.totals.voters.toLocaleString()}
		{data.totals.voters === 1 ? 'person' : 'people'}, {pct(data.totals.yes / data.totals.votes)} yes.
		{#if data.totals.trady}{data.totals.trady.toLocaleString()} came from trady.{/if}
		<a href="/vote">Add yours.</a>
	</p>

	<Funnel {...data.pairCounts} />
	<p class="muted note">
		Every pair <code>kit.css</code> can make, a ground and a color on it, down to the ones people
		like. A pair counts as voted on when it was the text or the accent in a set someone voted on.
		<a href="/map">See them all on the map.</a>
	</p>

	<p class="visually-hidden" aria-live="polite">{copied}</p>

	<section class="section">
		<h2>Picked: use these</h2>
		{#if data.picked.length}
			<p class="muted">
				The sets marked USE THIS. They live in <code>kit.css</code>, so any project that links it can
				use one by name on <code>&lt;html&gt;</code> or any element. Votes keep running on them too.
			</p>
			<ul class="sets">
				{#each data.picked as s}
					{@render setCard(s, s.pick ?? undefined)}
				{/each}
			</ul>
		{:else}
			<p class="muted">
				None yet. A set gets picked with <code>scripts/pick.py</code> in the kit repo, never from this
				page, so nobody passing by can mark one.
			</p>
		{/if}
	</section>

	<section class="section">
		<h2>Go-to sets</h2>
		<p class="muted">
			Sets that won at least twice, from two people or from one person on a second look, and lost
			no more than one vote in four. Copy a set's tokens into a project that uses
			<code>kit.css</code> and everything else follows.
		</p>
		{#if data.goTo.length}
			<ul class="sets">
				{#each data.goTo as s}{@render setCard(s, s.kit ? `trady: ${s.kit}` : undefined)}{/each}
			</ul>
		{:else}
			<p>
				None yet. The voter now deals a set someone liked back for a second look, one card in four.
				Win it twice and it lands here.
			</p>
		{/if}
	</section>

	<section class="section">
		<h2>Trady's kits</h2>
		<p class="muted">
			The 13 kits <a href="https://trady.ookb.co/">To Really Appreciate Design You</a> draws from,
			voted on there with the kit on screen. They're a small, fixed set, so they gather votes faster
			than anything the voter deals.
		</p>
		<ul class="sets">
			{#each data.kits as k}{@render setCard(k, k.kit)}{/each}
		</ul>
	</section>

	<section class="section">
		<h2>Liked once, waiting</h2>
		<p class="muted">
			{data.waiting.count.toLocaleString()}
			{data.waiting.count === 1 ? 'set has' : 'sets have'} one win and no verdict yet. These are what
			the voter deals back for a second look. The newest:
		</p>
		{#if data.waiting.shown.length}
			<ul class="sets small">
				{#each data.waiting.shown as s}{@render setCard(s)}{/each}
			</ul>
		{/if}
	</section>

	<section class="section">
		<h2>Pairings: liked and not</h2>
		<p class="muted">
			A color is only good or bad next to another one, so nothing here is rated alone. These are
			pairs out of the sets, an accent on its ground and a text on its ground. Many sets share a
			pair, so pairs gather votes faster than whole sets. A pair needs 2 votes. The ones people turn
			down stay listed: that's worth knowing too, and they still come back in the voter now and then.
		</p>
		{#each [['Accent on ground', 'Accent', data.accentPairs, data.accentPairsBottom], ['Text on ground', 'Text', data.textPairs, data.textPairsBottom]] as const as [title, role, liked, notLiked]}
			<h3>{title}</h3>
			<div class="two">
				<div>
					<h4>Liked</h4>
					{#if liked.length}
						{@render pairTable(liked, role, `${title}, liked`)}
					{:else}<p class="muted">Nothing with 2 votes yet.</p>{/if}
				</div>
				<div>
					<h4>Not liked</h4>
					{#if notLiked.length}
						{@render pairTable(notLiked, role, `${title}, not liked`)}
					{:else}<p class="muted">Nothing with 2 votes yet.</p>{/if}
				</div>
			</div>
		{/each}
	</section>

	<section class="section">
		<h2>How close to the line</h2>
		<p class="muted">
			Every set passes AA, 4.5:1. This is how the yes share changes as a pair moves further above
			that line.
		</p>
		<div class="two">
			<div>
				<h3>Accent on ground</h3>
				{@render bars(data.accentBands, 'Yes share by accent-on-ground contrast', 'Contrast')}
			</div>
			<div>
				<h3>Text on ground</h3>
				{@render bars(data.textBands, 'Yes share by text-on-ground contrast', 'Contrast')}
			</div>
		</div>
	</section>

	{#if data.dropped.length}
		<section class="section">
			<h2>Turned down</h2>
			<p class="muted">
				Sets with two or more votes where at least two in three said no. Kept as a record, and still
				dealt back for a second look now and then: taste changes.
			</p>
			<ul class="sets small">
				{#each data.dropped as s}{@render setCard(s)}{/each}
			</ul>
		</section>
	{/if}

	<section class="section">
		<h2>Which scales sit well on which</h2>
		<p class="muted">
			The same pairing a level up: an accent's scale on a ground's scale, across every set that put
			them together. Needs 3 votes.
		</p>
		<div class="two">
			<div>
				<h3>Most liked</h3>
				{#if data.scaleTop.length}
					{@render bars(data.scaleTop, 'Scale pairings by share of yes votes')}
				{:else}<p class="muted">No scale pairing has 3 votes yet.</p>{/if}
			</div>
			<div>
				<h3>Least liked</h3>
				{#if data.scaleBottom.length}
					{@render bars(data.scaleBottom, 'Mostly disliked scale pairings')}
				{:else}<p class="muted">No scale pairing with 3 votes is mostly disliked yet.</p>{/if}
			</div>
		</div>
		<p class="muted note">
			Every list here is ordered by how sure the votes make us, not by raw share, so one lucky yes
			doesn't top it.
		</p>
	</section>
{/if}

<style>
	h3 {
		font-size: var(--text-md);
		line-height: var(--leading-md);
		margin: 1.5rem 0 0.75rem;
	}

	.sets {
		list-style: none;
		margin: 1.5rem 0 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr));
		gap: 2.25rem 1.5rem;
	}

	.sets.small {
		grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr));
	}

	h4 {
		font-size: var(--text-sm);
		line-height: var(--leading-sm);
		text-transform: uppercase;
		letter-spacing: 0.08em;
		margin: 0 0 0.375rem;
	}

	.set {
		position: relative;
	}

	/* The stamp (RULES "The signatures so far"): Basteleur, uppercase, the
	   accent tilt, solid fill and a 2px rule. Ink on the page ground, so it
	   reads on every set it lands on. */
	.use-this {
		position: absolute;
		top: 1.5rem;
		right: -0.375rem;
		z-index: 1;
		font-family: 'Basteleur', var(--font-display);
		font-weight: bold;
		font-size: var(--text-sm);
		line-height: 1;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		padding: 0.375rem 0.5rem 0.25rem;
		background: var(--color-text);
		color: var(--color-bg);
		border: 2px solid var(--color-bg);
		outline: 2px solid var(--color-text);
		transform: rotate(8deg);
	}

	.set h3 {
		margin: 0 0 0.375rem;
		text-transform: capitalize;
	}

	.mini {
		border: 1px solid var(--color-border);
		padding: 0.75rem 1rem;
		display: flex;
		align-items: baseline;
		flex-wrap: wrap;
		gap: 0 0.75rem;
		min-height: 6rem;
	}

	.small .mini {
		min-height: 4.5rem;
	}

	.aa {
		font-weight: bold;
		font-size: var(--text-2xl);
		line-height: var(--leading-2xl);
	}

	.small .aa {
		font-size: var(--text-xl);
		line-height: var(--leading-xl);
	}

	.line u {
		text-decoration-thickness: 2px;
		text-underline-offset: 0.2em;
		font-weight: bold;
	}

	.roles {
		margin: 0.75rem 0 0;
	}

	.roles div {
		display: grid;
		grid-template-columns: 4rem 1fr;
		align-items: baseline;
		border-bottom: 1px solid var(--color-border);
		padding: 0.375rem 0;
	}

	.roles dt,
	.roles dd {
		margin: 0;
		font-size: var(--text-sm);
		line-height: var(--leading-sm);
	}

	/* Swatch, then name and hex (free to wrap), then the ratio held right. */
	.roles dd {
		display: grid;
		grid-template-columns: auto 1fr auto;
		align-items: baseline;
		gap: 0 0.5rem;
	}

	.id {
		overflow-wrap: anywhere;
	}

	.ratio {
		white-space: nowrap;
	}

	/* A swatch beside a token name. Decorative: the name and hex carry it. */
	.chip {
		display: inline-block;
		width: 0.75rem;
		height: 0.75rem;
		border: 1px solid var(--color-border);
		align-self: center;
		flex: none;
	}

	.foot {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		margin: 0.375rem 0 0;
		font-size: var(--text-sm);
		line-height: var(--leading-sm);
	}

	.foot.use {
		border-bottom: 1px solid var(--color-border);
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
		min-height: 2.75rem; /* 44px touch target */
		padding: 0 0 0 0.75rem;
		cursor: copy;
	}

	@media (hover: hover) {
		.copy:hover {
			background: var(--color-accent);
			color: var(--color-bg);
			text-decoration: none;
		}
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
	}

	thead th {
		font-weight: bold;
	}

	tbody th {
		font-weight: normal;
		white-space: nowrap;
	}

	/* The pair itself: the other color set on the ground, as it was voted on. */
	.pair {
		display: inline-block;
		min-width: 2.25rem;
		margin-right: 0.5rem;
		padding: 0 0.375rem;
		border: 1px solid var(--color-border);
		font-weight: bold;
		text-align: center;
	}

	tbody th .muted {
		margin-left: 0.375rem;
	}

	.share {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	td:nth-child(2) {
		width: 60%;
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

	.num {
		min-width: 3rem;
		text-align: right;
	}

	/* Side by side when both fit, stacked when they don't. */
	.two {
		display: flex;
		flex-wrap: wrap;
		gap: 0 2rem;
	}

	.two > div {
		flex: 1 1 24rem;
		min-width: 0;
	}

	.note {
		font-size: var(--text-sm);
		line-height: var(--leading-sm);
		margin-top: 0.75rem;
	}
</style>
