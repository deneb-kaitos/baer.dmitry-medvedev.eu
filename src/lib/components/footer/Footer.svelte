<footer>
	<nav aria-label="Legal">
		<a href="/legal-notice/">legal notice</a>
		<a href="/privacy-policy/">privacy policy</a>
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

			min-height: 3rem;

			& > a {
				padding: 0.5rem;
			}
		}
	}
</style>
