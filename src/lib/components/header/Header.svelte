<script>
	import Logo from '#lib/assets/logo.svelte';
	import { getHeaderMenu } from './context.js';

	const menu = getHeaderMenu();
</script>

<header>
	<nav id="site-header-nav" aria-label="main navigation">
		<a href="/" aria-label="home page"><Logo /></a>
	</nav>

	<div id="site-header-menu">
		{@render $menu?.()}
	</div>
</header>

<style>
	header {
		grid-area: site-header;

		position: sticky;
		top: 0;
		z-index: 999;

		display: grid;
		grid-template-areas:
			'site-header-nav'
			'site-header-menu';
		grid-template-rows: auto auto;
		gap: calc(var(--grid-gap) / 4);

		justify-content: center;
		align-items: center;
		min-height: 3rem;

		background-color: var(--color-normal-bg);

		& > #site-header-nav {
			grid-area: site-header-nav;

			display: flex;
			justify-content: center;
			align-items: center;

			padding: 1rem;
		}

		& > #site-header-menu {
			grid-area: site-header-menu;

			display: flex;
			justify-content: center;
			align-items: center;
			flex-wrap: wrap;
			gap: var(--grid-gap);
		}
	}
</style>
