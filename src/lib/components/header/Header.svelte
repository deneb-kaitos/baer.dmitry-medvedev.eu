<header>
	<nav>
		<div class="unifaktur header_logo">Bär</div>
	</nav>
</header>

<style>
	.header_logo {
		font-size: 2rem;
	}

	header {
		display: flex;
		position: sticky;
		top: 0;
		z-index: 100;

		min-height: 3rem;
		justify-content: center;
		align-items: center;
		background-color: var(--color-surface);

		& > nav {
			display: grid;
			grid-auto-flow: column;
			grid-auto-columns: 1fr;
			align-items: center;
			text-align: center;
			gap: 0.5rem;
			padding: 1rem;
			border-bottom: 1px solid var(--color-border);
		}
	}
</style>
