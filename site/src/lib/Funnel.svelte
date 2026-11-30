<script lang="ts">
	// From every pair the kit can make, down to the ones people like. The
	// first three are fixed by kit.css; the last three move with every vote.
	import { PAIR_COUNTS } from '#lib/palette.ts';

	let { voted, liked, turned }: { voted: number; liked: number; turned: number } = $props();
	const fmt = (n: number) => n.toLocaleString();
</script>

<dl class="funnel">
	<div><dt>Pairs</dt><dd>{fmt(PAIR_COUNTS.all)}</dd></div>
	<div><dt>Pass AA</dt><dd>{fmt(PAIR_COUNTS.aa)}</dd></div>
	<div><dt>Pass AAA</dt><dd>{fmt(PAIR_COUNTS.aaa)}</dd></div>
	<div><dt>Voted on</dt><dd>{fmt(voted)}</dd></div>
	<div><dt>Liked</dt><dd>{fmt(liked)}</dd></div>
	<div><dt>Turned down</dt><dd>{fmt(turned)}</dd></div>
</dl>

<style>
	.funnel {
		display: flex;
		flex-wrap: wrap;
		margin: 1.5rem 0;
		border-top: 2px solid var(--color-border);
	}

	.funnel div {
		flex: 1 1 8rem;
		padding: 0.75rem 1rem 0.75rem 0;
		border-bottom: 1px solid var(--color-border);
	}

	.funnel dt {
		font-size: var(--text-xs);
		line-height: var(--leading-xs);
		text-transform: uppercase;
		letter-spacing: 0.08em;
		font-weight: bold;
	}

	.funnel dd {
		margin: 0;
		font-size: var(--text-xl);
		line-height: var(--leading-xl);
		font-variant-numeric: tabular-nums;
	}
</style>
