<script>
	import favicon from '#lib/assets/favicon.svg';
	import '@fontsource/unifrakturmaguntia';
	import Header from '#lib/components/header/Header.svelte';
	import Footer from '#lib/components/footer/Footer.svelte';

	/** @type {{children: import('svelte').Snippet}} */
	let { children } = $props();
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
		width: 80rem;
		justify-self: center;
	}
</style>
