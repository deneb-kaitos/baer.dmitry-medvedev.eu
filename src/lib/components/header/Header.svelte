<script>
	import Logo from '../../assets/logo.svelte';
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
		display: grid;
		grid-template-areas:
			'site-header-nav'
			'site-header-menu';
		grid-template-rows: auto auto;
		gap: calc(var(--grid-gap) / 4);
		position: sticky;
		top: 0;
		z-index: 999;

		min-height: 3rem;
		justify-content: center;
		align-items: center;

		& > #site-header-nav {
			grid-area: site-header-nav;
			display: grid;
			grid-auto-flow: column;
			grid-auto-columns: 1fr;
			align-items: center;
			text-align: center;
			gap: 0.5rem;
			padding: 1rem;
		}

		& > #site-header-menu {
			grid-area: site-header-menu;

			display: flex;
			align-items: center;
			justify-content: center;
		}
	}
</style>
