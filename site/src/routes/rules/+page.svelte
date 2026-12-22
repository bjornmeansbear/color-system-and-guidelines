<script lang="ts">
	import { BY_NAME, PICKS, contrast } from '#lib/palette.ts';

	const c = (n: string) => BY_NAME.get(n)!;
	const steps = Array.from({ length: 10 }, (_, i) => i);
	const ratio = (a: string, b: string) => contrast(c(a), c(b)).toFixed(1);
	// Three hue scales, aligned by step, to show the shared lightness.
	const scales = ['pink', 'goldenrod', 'cornflower'];
</script>

<svelte:head>
	<title>Rules — Wjavelength</title>
</svelte:head>

<h1>Rules</h1>
<p class="lede">
	The color and type rules I design with, short. Every decision behind them, with its reasons and
	its date, is in <a href="/rules/full">the full rules</a>. The rest of my design rules are on
	<a href="https://bjornpaedia.wjerk.shop/static/Design%2520Rules.html">Bjornpaedia</a>.
</p>

<section class="section rule">
	<div class="words">
		<h2>Pink is home</h2>
		<p>
			Every Wjerk page starts with one accent, <code>pink-5</code>. It carries links, focus rings and
			the one loud thing on a page. People expect green or blue from climate design work. Pink is the
			surprise, and it has been mine through every version of this palette.
		</p>
		<p>
			A project can take another bright color from the kit as its accent: orange, red, goldenrod,
			cornflower. It gets the same contrast check as everything else. Blue picked because nothing else
			was decided stays out.
		</p>
	</div>
	<div class="show" aria-hidden="true">
		<div class="strip">
			{#each steps as s}
				<span class="step" class:mark={s === 5} style="background: {c(`pink-${s}`).hex}"></span>
			{/each}
		</div>
		<p class="cap mono">pink-0 to pink-9. The accent is pink-5, {ratio('pink-5', 'white-0')}:1 on the White.</p>
	</div>
</section>

<section class="section rule">
	<div class="words">
		<h2>Paper and ink</h2>
		<p>
			The ground is a warm, slightly yellow white, <code>white-0</code>. The text is a dark
			brown-black, <code>black-9</code>, at {ratio('black-9', 'white-0')}:1. In dark mode the page
			follows your system setting: <code>brown-9</code> ground, <code>brown-0</code> text,
			<code>pink-3</code> accent.
		</p>
	</div>
	<div class="show pair" aria-hidden="true">
		<div class="sheet" style="background: {c('white-0').hex}; color: {c('black-9').hex}; border-color: {c('black-9').hex}">
			<span class="aa">Aa</span>
			<span>Light, with a <u style="color: {c('pink-5').hex}">link</u></span>
		</div>
		<div class="sheet" style="background: {c('brown-9').hex}; color: {c('brown-0').hex}; border-color: {c('brown-0').hex}">
			<span class="aa">Aa</span>
			<span>Dark, with a <u style="color: {c('pink-3').hex}">link</u></span>
		</div>
	</div>
</section>

<section class="section rule">
	<div class="words">
		<h2>Steps decide contrast</h2>
		<p>
			Every scale runs from 0, the lightest, to 9, the darkest, and every scale has the same lightness
			at each step. The step numbers predict contrast whatever the hues: text in step 0 or 1 on a
			ground of step 7, 8 or 9 clears AAA, in any pair of scales. I still measure every pair before it
			ships. <a href="/contrast">Contrast</a> checks any two, and <a href="/map">the map</a> shows all
			of them at once.
		</p>
	</div>
	<div class="show" aria-hidden="true">
		{#each scales as f}
			<div class="strip labeled">
				<span class="label mono">{f}</span>
				{#each steps as s}
					<span class="step" style="background: {c(`${f}-${s}`).hex}"></span>
				{/each}
			</div>
		{/each}
		<div class="strip labeled">
			<span class="label"></span>
			{#each steps as s}<span class="num mono">{s}</span>{/each}
		</div>
	</div>
</section>

<section class="section rule">
	<div class="words">
		<h2>Lines, not boxes</h2>
		<p>
			Structure comes from solid 1–2px rules and whitespace. No gradients. Rounded corners only at the
			size of a badge or a pill. When two things need to read as separate, I reach for a rule, a change
			of ground, whitespace or an offset outline first. A drop shadow comes last.
		</p>
	</div>
	<div class="show demo" aria-hidden="true">
		<div class="panel">A panel: a 2px rule, square corners.</div>
		<span class="pill">A pill</span>
		<div class="offset">An offset outline</div>
	</div>
</section>

<section class="section rule">
	<div class="words">
		<h2>Type</h2>
		<p>
			Every typeface is open-license and self-hosted, or the system font. Never a commercial webfont.
			Line heights sit on a 6px baseline (18, 24, 30, 36px), and every size is in rem, so a larger
			text setting in your browser scales all of it. A few degrees of tilt marks the one loud thing on
			a page.
		</p>
	</div>
	<div class="show" aria-hidden="true">
		<span class="stamp">Use this</span>
	</div>
</section>

<section class="section rule">
	<div class="words">
		<h2>Sets</h2>
		<p>
			A set is a ground, a text color and an accent that work together. The ones marked USE THIS live
			in <code>kit.css</code> by name, so a page takes one with a single attribute:
			<code>&lt;html data-set="notepad-eraser"&gt;</code>. Anyone can <a href="/vote">vote</a> on sets,
			and <a href="/results">the results</a> show what people like and what they turn down.
		</p>
	</div>
	<ul class="show sets">
		{#each PICKS as p}
			<li>
				<a href="/set/{p.ground}/{p.text}/{p.accent}" style="background: {c(p.ground).hex}; color: {c(p.text).hex}">
					<span>{p.name}</span>
					<span class="dot" style="background: {c(p.accent).hex}" aria-hidden="true"></span>
				</a>
			</li>
		{/each}
	</ul>
</section>

<section class="section rule">
	<div class="words">
		<h2>Your settings win</h2>
		<p>
			Some settings are about being able to read a page at all. Text size and zoom, reduced motion,
			increased contrast, forced colors and dark mode win over the style, every time, in every
			project.
		</p>
	</div>
</section>

<section class="section rule">
	<div class="words">
		<h2>Using it</h2>
		<p>
			Copy <a href="/kit.css" download>kit.css</a> into a project and link it. There's no build step
			and no package. Override <code>--color-accent</code>, or pick a set. Check new pairs with
			<code>scripts/contrast.py</code> in
			<a href="https://github.com/bjornmeansbear/color-system-and-guidelines">the repo</a>. It's all
			public domain.
		</p>
		<p><a href="/rules/full">Every color and type rule, in full</a></p>
		<p>
			The rules for interfaces, books, talks and how I decide are on
			<a href="https://bjornpaedia.wjerk.shop/static/Design%2520Rules.html">Bjornpaedia</a>.
		</p>
	</div>
</section>

<style>
	/* Words and their picture side by side when there's room, stacked when not. */
	.rule {
		display: flex;
		flex-wrap: wrap;
		gap: 1.5rem 3rem;
		align-items: flex-start;
	}

	.words {
		flex: 1 1 22rem;
		max-width: 40rem;
	}

	.words h2 {
		margin-top: 0;
	}

	.show {
		flex: 1 1 18rem;
		min-width: 0;
	}

	.strip {
		display: grid;
		grid-template-columns: repeat(10, 1fr);
	}

	.strip.labeled {
		grid-template-columns: 6rem repeat(10, 1fr);
		align-items: center;
	}

	.step {
		height: 2.25rem;
	}

	.step.mark {
		outline: 2px solid var(--color-text);
		outline-offset: 2px;
		position: relative;
	}

	.label,
	.num {
		font-size: var(--text-xs);
		line-height: var(--leading-xs);
	}

	.num {
		text-align: center;
		padding-top: 0.25rem;
	}

	.cap {
		margin: 0.75rem 0 0;
	}

	.pair {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.75rem;
	}

	.sheet {
		border: 2px solid;
		padding: 1rem;
		min-height: 7.5rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		font-size: var(--text-sm);
		line-height: var(--leading-sm);
	}

	.aa {
		font-weight: bold;
		font-size: var(--text-2xl);
		line-height: var(--leading-2xl);
	}

	.demo {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1.5rem;
		font-size: var(--text-sm);
		line-height: var(--leading-sm);
	}

	.panel {
		border: 2px solid var(--color-border);
		padding: 1rem;
		flex: 1 1 100%;
	}

	.pill {
		border: 1px solid var(--color-border);
		border-radius: 999px;
		padding: 0.25rem 0.875rem;
		font-weight: bold;
	}

	.offset {
		border: 2px solid var(--color-border);
		box-shadow: 0.375rem 0.375rem 0 var(--color-text);
		padding: 0.75rem 1rem;
	}

	.stamp {
		display: inline-block;
		margin: 0.75rem;
		font-family: 'Basteleur', var(--font-display);
		font-weight: bold;
		font-size: var(--text-xl);
		line-height: 1;
		text-transform: uppercase;
		padding: 0.375rem 0.625rem 0.25rem;
		background: var(--color-text);
		color: var(--color-bg);
		outline: 2px solid var(--color-text);
		outline-offset: 3px;
		transform: rotate(-8deg);
	}

	.sets {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(10.5rem, 1fr));
		gap: 0.5rem;
	}

	.sets a {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		min-height: 2.75rem;
		padding: 0.5rem 0.75rem;
		border: 1px solid var(--color-border);
		font-size: var(--text-sm);
		line-height: var(--leading-sm);
		font-weight: bold;
		text-decoration: none;
	}

	.sets a:hover {
		outline: 2px solid var(--color-text);
		outline-offset: 2px;
	}

	.dot {
		flex: none;
		width: 0.875rem;
		height: 0.875rem;
		border-radius: 999px;
	}
</style>
