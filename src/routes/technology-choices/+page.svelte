<script>
	import SvelteKit, { metadata as sveltekit } from './SvelteKit.svelte';
	import FreeBSD, { metadata as freebsd } from './FreeBSD.svelte';
	import Neovim, { metadata as neovim } from './Neovim.svelte';

	const technologies = [
		{ Component: SvelteKit, ...sveltekit },
		{ Component: FreeBSD, ...freebsd },
		{ Component: Neovim, ...neovim }
	];
</script>

<svelte:head>
	<title>Technology choices</title>
	<meta name="description" content="The technological and engineering choices behind BAER." />
</svelte:head>

<article>
	<h1>Technology choices</h1>

	<nav id="toc" aria-labelledby="toc-heading">
		<h2 id="toc-heading">Table of contents</h2>

		<ul>
			{#each technologies as { id, title } (id)}
				<li>
					<a href="#{id}">{title}</a>
				</li>
			{/each}
		</ul>
	</nav>

	{#each technologies as { id, Component } (id)}
		<Component />
	{/each}
</article>

<style>
	article {
		display: grid;
		gap: 1rem;

		grid-template-columns: repeat(2, minmax(0, 1fr));
		grid-template-rows: auto auto;
		grid-auto-rows: auto;

		font-size: 0.9rem;
	}

	h1,
	nav {
		grid-column: 1 / -1;
	}
</style>
