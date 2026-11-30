<footer>
	<nav aria-label="legal links">
		<a href="/legal-notice/" aria-label="legal notice">legal notice</a>
		<a href="/privacy-policy/" aria-label="privacy policy">privacy policy</a>
		<a href="/technology-choices/" aria-label="technology used">tech choices</a>
	</nav>
</footer>

<style>
	footer {
		& > nav {
			display: flex;
			justify-content: center;
			align-items: center;
			gap: 0.5rem;
			border-top: 1px solid var(--color-border);
			background-color: var(--color-surface);
			font-size: 0.85rem;

			min-height: 3rem;

			& > a {
				padding: 0.5rem;
			}
		}
	}
</style>
