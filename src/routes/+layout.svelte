<script>
	import '@fontsource-variable/roboto-flex/full.css';
	import '../app.css';

	import { initHeaderMenu } from '#lib/components/header/context.js';
	import favicon from '#lib/assets/favicon.svg';
	import Header from '#lib/components/header/Header.svelte';
	import Footer from '#lib/components/footer/Footer.svelte';

	/** @type {{children: import('svelte').Snippet}} */
	let { children } = $props();

	initHeaderMenu();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Header />
<main>
	{@render children()}
</main>
<Footer />

<style>
	main {
		grid-area: site-main;
		display: grid;
		grid-auto-flow: row;
		gap: var(--grid-gap);
		width: var(--content-default-width);
		justify-self: center;

		grid-template-areas:
			'.'
			'article-menu'
			'article'
			'.';
		grid-template-rows: auto auto 1fr auto;
	}
</style>
