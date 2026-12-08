<script lang="ts">
	import '../../../kit.css';
	import '#lib/site.css';
	import { page } from '$app/state';
	import { IN_USE } from '#lib/in-use.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const nav = [
		{ href: '/palette', label: 'Palette' },
		{ href: '/contrast', label: 'Contrast' },
		{ href: '/map', label: 'Map' },
		{ href: '/vote', label: 'Vote' },
		{ href: '/ab', label: 'A/B' },
		{ href: '/results', label: 'Results' },
		{ href: '/rules', label: 'Rules' }
	];
</script>

<a class="skip" href="#main">Skip to content</a>

<header>
	<div class="wrap bar">
		<a class="wordmark" href="/" aria-current={page.url.pathname === '/' ? 'page' : undefined}
			>Wjavelength</a
		>
		<nav aria-label="Site">
			<ul>
				{#each nav as item}
					<li>
						<a
							href={item.href}
							aria-current={page.url.pathname.startsWith(item.href) ? 'page' : undefined}
							>{item.label}</a
						>
					</li>
				{/each}
				<li><a href="/kit.css" download>kit.css</a></li>
			</ul>
		</nav>
	</div>
</header>

<main id="main" class="wrap">
	{@render children()}
</main>

<!-- Like a.wjerk.shop's footer: plain stacked lists in columns, an em dash
     as the only divider. Stacked on phones, side by side when there's room. -->
<footer>
	<div class="wrap foot">
		<ul>
			<li>Wjavelength. {new Date().getFullYear()}.</li>
			<li>The Wjerk color system: the palette, the reasoning behind it, and a vote on what it makes.</li>
			<li>—</li>
			<li>A <a href="https://a.wjerk.shop/">Wjerk</a> project.</li>
		</ul>
		<ul aria-label="Projects built on the system">
			{#each IN_USE as p}
				<li><a href={p.href}>{p.name}</a></li>
			{/each}
		</ul>
		<ul>
			<li>Source: <a href="https://github.com/bjornmeansbear/color-system-and-guidelines">github.com/bjornmeansbear/color-system-and-guidelines</a></li>
			<li>License: public domain.</li>
			<li>—</li>
			<li>Hosting: Cloudflare Workers.</li>
			<li>Typography: system sans; Basteleur (Velvetyne, OFL) on the vote cards.</li>
		</ul>
	</div>
</footer>

<style>
	header {
		border-bottom: 2px solid var(--color-border);
	}

	.bar {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.75rem 1.5rem;
		padding-top: 1.125rem;
		padding-bottom: 1.125rem;
	}

	.wordmark {
		font-weight: bold;
		font-size: var(--text-lg);
		line-height: var(--leading-lg);
		text-decoration: none;
		letter-spacing: -0.01em;
	}

	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.25rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	nav a {
		text-decoration-color: transparent;
	}

	nav a[aria-current='page'] {
		text-decoration-color: var(--color-accent);
		font-weight: bold;
	}

	/* The footer follows a.wjerk.shop's: lists of plain text in full ink, a
	   1px rule above, and links in cornflower with the browser's own underline
	   (cornflower-6 on the White 7.38:1; cornflower-3 on brown-9 10.50:1). Hover
	   only turns a link to the accent; no fill, unlike links in the page body. */
	footer {
		--footer-link: var(--cornflower-6);
		border-top: 1px solid var(--color-border);
		padding: 1.5rem 0 3rem;
	}

	@media (prefers-color-scheme: dark) {
		footer {
			--footer-link: var(--cornflower-3);
		}
	}

	.foot {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	@media (min-width: 55rem) {
		.foot {
			flex-direction: row;
			gap: 2rem;
		}
	}

	.foot ul {
		flex: 1;
		display: block; /* the header nav's ul is a row; these are plain lists */
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.foot li {
		display: list-item;
		margin: 0;
		padding: 0;
	}

	.foot a {
		color: var(--footer-link);
		text-decoration: underline;
		text-decoration-color: currentColor;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.15em;
		overflow-wrap: anywhere;
	}

	.foot a:hover {
		background: none;
		color: var(--color-accent);
		text-decoration: underline;
	}
</style>
