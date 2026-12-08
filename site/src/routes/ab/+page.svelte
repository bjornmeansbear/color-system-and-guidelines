<script lang="ts">
	import { onMount } from 'svelte';
	import { ARCHIVED, LATEST, ROUNDS, type AbSet } from '#lib/ab.ts';

	// A/B: two whole palettes, each shown as a real page, one picked.
	// Every set comes from scripts/generate.py and already passes 5:1, OKLab
	// separation and colorblind checks; this page only asks which reads better.

	type Pick = 'a' | 'b' | 'both' | 'neither';
	interface Vote { id: string; a: string; b: string; pick: Pick; mine?: boolean; archived?: boolean }

	let round = $state(LATEST);
	let sets = $derived(ROUNDS.get(round) ?? []);
	let votes = $state<Vote[]>([]);
	let pair = $state<[number, number] | null>(null);
	let last: [number, number] | null = null;
	let tab = $state<'vote' | 'rank'>('vote');
	let note = $state('');
	let voter = '';
	let loaded = $state(false);

	const KIND_LABEL = { quote: 'Quote', object: 'Object', person: 'Person', term: 'Term' } as const;
	const title = (n: string) => n.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('-');
	const idx = (name: string) => sets.findIndex((s) => s.name === name);

	function voterId() {
		try {
			let id = localStorage.getItem('wjavelength-voter');
			if (!id) { id = crypto.randomUUID(); localStorage.setItem('wjavelength-voter', id); }
			return id;
		} catch { return crypto.randomUUID(); }
	}

	// Bradley-Terry by MM: ties and both-or-neither count half a win each,
	// one virtual tie against an average set keeps a single vote from running away.
	let rank = $derived.by(() => {
		const N = sets.length;
		const w = Array(N).fill(1), yes = Array(N).fill(0), no = Array(N).fill(0), won = Array(N).fill(0), seen = Array(N).fill(0);
		const n = Array.from({ length: N }, () => Array(N).fill(0));
		for (const v of votes) {
			const a = idx(v.a), b = idx(v.b);
			if (a < 0 || b < 0) continue;
			n[a][b]++; n[b][a]++; seen[a]++; seen[b]++;
			if (v.pick === 'a') { w[a]++; won[a]++; }
			else if (v.pick === 'b') { w[b]++; won[b]++; }
			else { w[a] += 0.5; w[b] += 0.5; if (v.pick === 'both') { yes[a]++; yes[b]++; } else { no[a]++; no[b]++; } }
		}
		let p = Array(N).fill(1);
		for (let it = 0; it < 100; it++) {
			const q = p.map((pi, i) => {
				let d = 2 / (pi + 1);
				for (let j = 0; j < N; j++) if (n[i][j]) d += n[i][j] / (pi + p[j]);
				return w[i] / d;
			});
			const g = Math.exp(q.reduce((s, x) => s + Math.log(x), 0) / N);
			p = q.map((x) => x / g);
		}
		const order = [...Array(N).keys()].sort((i, j) => p[j] - p[i]);
		return { p, won, seen, yes, no, n, order };
	});

	// What the votes lean toward: logistic regression on feature differences.
	const FEATS = [
		['dark', 'dark sheets', 'light sheets'], ['warm', 'warm sheets', 'cool sheets'],
		['loud', 'a louder accent', 'a quieter accent'], ['ground_chroma', 'a colored sheet', 'a near-neutral sheet'],
		['text_contrast', 'harder text contrast', 'softer text contrast']
	] as const;
	let lean = $derived.by(() => {
		const f = (s: AbSet) => FEATS.map(([k]) => k === 'text_contrast' ? Math.log(s.features[k]) : k === 'loud' || k === 'ground_chroma' ? s.features[k] * 10 : s.features[k]);
		const X: number[][] = [], y: number[] = [];
		for (const v of votes) {
			if (v.pick !== 'a' && v.pick !== 'b') continue;
			const a = sets[idx(v.a)], b = sets[idx(v.b)];
			if (!a || !b) continue;
			const fa = f(a), fb = f(b);
			X.push(fa.map((x, i) => x - fb[i])); y.push(v.pick === 'a' ? 1 : 0);
		}
		if (X.length < 8) return { n: X.length, rows: [] as { text: string; w: number }[] };
		let w = FEATS.map(() => 0);
		for (let it = 0; it < 400; it++) {
			const g = w.map((wi) => 1.5 * wi);
			X.forEach((x, k) => {
				const pr = 1 / (1 + Math.exp(-x.reduce((s, xi, i) => s + xi * w[i], 0)));
				x.forEach((xi, i) => (g[i] += (pr - y[k]) * xi));
			});
			w = w.map((wi, i) => wi - 0.05 * g[i]);
		}
		const rows = FEATS.map(([, pos, neg], i) => ({
			w: w[i],
			text: Math.abs(w[i]) < 0.3 ? `No clear pull between ${pos} and ${neg}` : `Leaning to ${w[i] > 0 ? pos : neg}`
		})).sort((a, b) => Math.abs(b.w) - Math.abs(a.w));
		return { n: X.length, rows };
	});

	// Next pair: least compared, close in strength, never the same pair twice running.
	function next() {
		const r = rank, N = sets.length;
		let best: [number, number] | null = null, bs = Infinity;
		for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
			if (last && ((last[0] === i && last[1] === j) || (last[0] === j && last[1] === i))) continue;
			const s = 3 * r.n[i][j] + 0.4 * (r.seen[i] + r.seen[j]) + Math.abs(Math.log(r.p[i] / r.p[j])) + Math.random() * 0.8;
			if (s < bs) { bs = s; best = [i, j]; }
		}
		pair = best && (Math.random() < 0.5 ? best : [best[1], best[0]]);
	}

	async function load() {
		loaded = false;
		const archived = (ARCHIVED.get(round) ?? []).map((v, i) => ({ ...v, id: `archived-${i}`, archived: true }));
		let live: Vote[] = [];
		try {
			const res = await fetch(`/api/ab?round=${round}&voter=${voter}`);
			if (res.ok) live = await res.json();
		} catch { note = 'Votes could not load. Yours will still be sent.'; }
		votes = [...archived, ...live];
		loaded = true;
		next();
	}

	async function vote(pick: Pick) {
		if (!pair || round !== LATEST) return;
		const v: Vote = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), a: sets[pair[0]].name, b: sets[pair[1]].name, pick, mine: true };
		votes = [...votes, v];
		last = pair;
		next();
		try {
			const res = await fetch('/api/ab', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...v, round, voter }) });
			if (!res.ok) throw new Error();
			note = '';
		} catch { note = 'That vote did not save. Check your connection.'; }
	}

	async function undo() {
		const mine = votes.filter((v) => v.mine);
		const v = mine.at(-1);
		if (!v) return;
		votes = votes.filter((x) => x !== v);
		pair = [idx(v.a), idx(v.b)];
		last = null;
		note = 'Last vote taken back.';
		try { await fetch('/api/ab', { method: 'DELETE', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: v.id, voter }) }); } catch {}
	}

	function keys(e: KeyboardEvent) {
		if (tab !== 'vote' || (e.target as HTMLElement).closest('input, textarea, select')) return;
		const m = ({ '1': 'a', ArrowLeft: 'a', '2': 'b', ArrowRight: 'b', '3': 'both', '4': 'neither' } as Record<string, Pick>)[e.key];
		if (m) { e.preventDefault(); vote(m); }
	}

	onMount(() => {
		voter = voterId();
		const r = Number(new URLSearchParams(location.search).get('round'));
		if (ROUNDS.has(r)) round = r;
		load();
	});

	let count = $derived(votes.length);
	let mineCount = $derived(votes.filter((v) => v.mine).length);
</script>

<svelte:window onkeydown={keys} />

<svelte:head><title>A/B — Wjavelength</title></svelte:head>

<h1>Which sheet would you rather read?</h1>
<p class="lede">
	Two palettes, each a real page: text, quieter text, one loud accent for the button, a second for
	links, and four tints that mark kinds of notes. Every color already clears 5:1 and stays apart
	under colorblind simulation. Your eye does the rest.
</p>

<div class="rounds" role="group" aria-label="Round">
	{#each [...ROUNDS.keys()] as r}
		<a href="?round={r}" aria-current={r === round ? 'page' : undefined}
			onclick={(e) => { e.preventDefault(); round = r; history.replaceState(null, '', `?round=${r}`); last = null; load(); }}
			>Round {r}{r === LATEST ? ', open' : ', closed'}</a>
	{/each}
</div>

<div class="tabs" role="tablist">
	<button role="tab" aria-selected={tab === 'vote'} onclick={() => (tab = 'vote')}>Vote</button>
	<button role="tab" aria-selected={tab === 'rank'} onclick={() => (tab = 'rank')}>Ranking</button>
</div>

{#if tab === 'vote'}
	{#if round !== LATEST}
		<p>Round {round} is closed. Its ranking is under Ranking; vote in round {LATEST}.</p>
	{:else if pair}
		<div class="pair">
			{#each pair as i, k (k)}
				{@const s = sets[i]}
				{@const h = s.hex}
				<section class="side" aria-label="Sheet {k ? 'B' : 'A'}">
					<p class="lab"><b>{k ? 'B' : 'A'}</b> <span>{s.measured.balance.mode}</span></p>
					<div class="sheet" style:background={h.ground} style:color={h.text} style:border-color={h.text}>
						<p class="date" style:color={h.muted}>8 December 02026 · Baltimore</p>
						<h2 style:color={h.text}>Chair-ness</h2>
						<p>
							A chair is a <mark style:background={h.kinds.term}>type<small>{KIND_LABEL.term}</small></mark> before it is a thing.
							<mark style:background={h.kinds.person}>Jasper Morrison<small>{KIND_LABEL.person}</small></mark> looked for the ordinary one, the
							<mark style:background={h.kinds.object}>111 Navy Chair<small>{KIND_LABEL.object}</small></mark>, and wrote that
							<mark style:background={h.kinds.quote}>the best things are hardly noticed<small>{KIND_LABEL.quote}</small></mark>.
						</p>
						<p class="small" style:color={h.muted}>Filed under Objects, Principles. Four notes.</p>
						<ul style:border-color={h.muted}>
							<li style:border-color={h.muted}><span class="fake-link" style:color={h.link}>Super Normal, the catalog</span></li>
							<li style:border-color={h.muted}><span class="fake-link" style:color={h.link}>How Buildings Learn</span></li>
						</ul>
						<span class="go" style:background={h.action} style:color={h.ground}>Borrow the book</span>
					</div>
					<div class="chips" aria-hidden="true">
						{#each [h.ground, h.text, h.muted, h.action, h.link, ...Object.values(h.kinds)] as c}<i style:background={c}></i>{/each}
					</div>
				</section>
			{/each}
		</div>
		<div class="bar" role="group" aria-label="Your choice">
			<button class="pick" onclick={() => vote('a')}>A is better<span class="vh"> (key 1)</span></button>
			<button class="pick" onclick={() => vote('b')}>B is better<span class="vh"> (key 2)</span></button>
			<button onclick={() => vote('both')}>Both good</button>
			<button onclick={() => vote('neither')}>Neither</button>
			<button onclick={undo} disabled={!mineCount}>Undo</button>
		</div>
	{:else if !loaded}
		<p>Loading votes.</p>
	{/if}
	<p class="status" aria-live="polite">
		{note} {count} vote{count === 1 ? '' : 's'} in round {round}, {mineCount} of them yours.
		{#if count < 20}About {20 - count} more gives a fair ranking of {sets.length} sets.{/if}
	</p>
{:else}
	<h2>Ranking, round {round}</h2>
	<p class="status">
		{count} votes. Strength is Bradley-Terry: 1.00 is average. Both-or-neither counts half a win
		each.{#if ARCHIVED.get(round)?.length} {ARCHIVED.get(round)?.length} came from the first test page.{/if}
	</p>
	<div class="scroll">
		<table>
			<thead><tr><th>#</th><th>Set</th><th>Colors</th><th class="n">Strength</th><th class="n">Won</th><th class="n">Both / neither</th></tr></thead>
			<tbody>
				{#each rank.order as i, k}
					{@const s = sets[i]}
					<tr>
						<td class="n">{k + 1}</td>
						<td>{title(s.name)}{s.from_pick ? ' (picked set, grown)' : s.kept_from ? ' (kept)' : ''}</td>
						<td><span class="sw">{#each [s.hex.ground, s.hex.text, s.hex.action, s.hex.link] as c}<i style:background={c}></i>{/each}</span></td>
						<td class="n">{rank.p[i].toFixed(2)}</td>
						<td class="n">{rank.won[i]} of {rank.seen[i]}</td>
						<td class="n">{rank.yes[i]} / {rank.no[i]}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
	<h2>What the votes lean toward</h2>
	<ul>
		{#if !lean.rows.length}
			<li>Needs 8 votes where one sheet won. There are {lean.n}.</li>
		{:else}
			{#each lean.rows as r}<li>{r.text} <span class="quiet">({r.w >= 0 ? '+' : '−'}{Math.abs(r.w).toFixed(2)})</span></li>{/each}
			<li class="quiet">From {lean.n} decided votes. A guess, not a finding, until about 30.</li>
		{/if}
	</ul>
	<details>
		<summary>Measured numbers for every set</summary>
		<div class="scroll">
			<table>
				<thead><tr><th>Set</th><th class="n">Text</th><th class="n">Muted</th><th class="n">Action</th><th class="n">Link</th><th class="n">Action/link apart</th><th class="n">Colorblind</th><th class="n">Kinds, colorblind</th><th>Ask me</th></tr></thead>
				<tbody>
					{#each sets as s}
						{@const c = s.measured.contrast}
						{@const d = s.measured.distance}
						<tr>
							<td>{title(s.name)}</td><td class="n">{c.text}</td><td class="n">{c.muted}</td><td class="n">{c.action}</td><td class="n">{c.link}</td>
							<td class="n">{d.action_link}</td><td class="n">{d.action_link_cvd}</td><td class="n">{d.kinds_min_cvd}</td><td>{s.ask.join('; ') || 'none'}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</details>
{/if}

<style>
	h1 { font-size: clamp(2rem, 7vw, 3.25rem); line-height: 1.05; }
	.lede { max-width: 62ch; }
	.rounds, .tabs { display: flex; flex-wrap: wrap; gap: 0.5rem; margin: 1rem 0; }
	.tabs button, .bar button {
		font: inherit; font-weight: 600; min-height: 44px; padding: 0 1rem; border-radius: 0;
		border: 2px solid var(--color-text); background: transparent; color: var(--color-text); cursor: pointer;
	}
	.tabs button[aria-selected='true'], .bar .pick { background: var(--color-text); color: var(--color-bg); }
	.bar button:disabled { opacity: 0.5; cursor: default; }
	.pair { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.25rem; }
	@media (min-width: 760px) { .pair { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
	.lab { display: flex; justify-content: space-between; margin: 0 0 0.5rem; }
	.lab span, .quiet, .status { color: var(--color-text-muted); }
	.sheet { border: 2px solid; padding: 1.4rem 1.25rem; border-radius: 0; }
	.sheet p { margin: 0 0 0.75rem; font-size: 1rem; line-height: 1.6; hyphens: auto; }
	.sheet .date, .sheet .small { font-size: 0.875rem; }
	.sheet h2 { font-size: 1.9rem; line-height: 1.05; margin: 0 0 0.6rem; }
	.sheet mark { color: inherit; padding: 1px 3px; }
	.sheet mark small { font-size: 0.75rem; font-weight: 600; margin-left: 0.25rem; white-space: nowrap; }
	.sheet ul { list-style: none; padding: 0; margin: 0.75rem 0; border-top: 1px solid; }
	.sheet li { border-bottom: 1px solid; padding: 0.45rem 0; }
	.fake-link { text-decoration: underline; text-underline-offset: 3px; }
	.go { display: inline-block; margin-top: 0.4rem; padding: 0.6rem 1rem; font-weight: 600; }
	.chips { display: flex; border: 1px solid var(--color-text); margin-top: 0.5rem; }
	.chips i { flex: 1; height: 18px; }
	.bar {
		position: sticky; bottom: 0; background: var(--color-bg); border-top: 2px solid var(--color-text);
		padding: 0.6rem 0; margin-top: 1rem; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 0.4rem;
	}
	.bar .pick { grid-column: span 3; }
	.bar button:not(.pick) { grid-column: span 2; padding: 0 0.4rem; }
	@media (min-width: 760px) {
		.bar { grid-template-columns: repeat(4, minmax(0, 1fr)) auto; }
		.bar .pick, .bar button:not(.pick) { grid-column: auto; }
	}
	.scroll { overflow-x: auto; }
	table { border-collapse: collapse; width: 100%; font-size: 0.9rem; }
	th, td { text-align: left; padding: 0.4rem; border-bottom: 1px solid var(--color-text); vertical-align: top; }
	.n { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
	.sw { display: flex; width: clamp(64px, 18vw, 120px); height: 28px; border: 1px solid var(--color-text); }
	.sw i { flex: 1; }
	.vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
</style>
