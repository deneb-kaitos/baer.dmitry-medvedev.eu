<footer>
	<nav aria-label="legal links">
		<a href="/legal-notice/" aria-label="legal notice">legal notice</a>
		<a href="/privacy-policy/" aria-label="privacy policy">privacy policy</a>
		<a href="/technology-choices/" aria-label="technology used">tech choices</a>
	</nav>
</footer>

<style>
	footer {
		grid-area: site-footer;
		z-index: 999;
		position: sticky;
		bottom: 0;

		background-color: var(--color-normal-bg);

		& > nav {
			display: flex;
			justify-content: center;
			align-items: center;
			gap: 0.5rem;
			font-size: 0.85rem;

			min-height: 3rem;

			& > a {
				padding: 0.5rem;
			}
		}
	}
</style>
