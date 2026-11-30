<script>
	import { page } from '$app/state';

	/** @type {{children: import('svelte').Snippet}} */
	let { children } = $props();

	/** @type {HTMLDialogElement | undefined} */
	let toc = $state();

	const base = '/how-baer-is-designed/';

	const chapters = [
		['independence', 'Why I operate my own infrastructure'],
		['infrastructure', 'Infrastructure requirements'],
		['costs', 'What independence costs'],
		['environments', 'Development and production environments'],
		['sveltekit', 'Why SvelteKit'],
		['articles', 'Articles as web documents'],
		['publication', 'Build and publication workflow'],
		['zfs-deployment', 'ZFS as a deployment mechanism'],
		['request-lifecycle', 'Request lifecycle and service isolation'],
		['performance', 'Page weight and performance'],
		['observability', 'Observability'],
		['resilience', 'Resilience and external dependencies'],
		['maintenance', 'Maintenance']
	];
</script>

<button
	class="toc-trigger"
	aria-haspopup="dialog"
	aria-controls="publication-toc"
	onclick={() => toc?.showModal()}
>
	ToC
</button>

<dialog id="publication-toc" bind:this={toc} aria-labelledby="toc-title">
	<div class="toc-header">
		<h2 id="toc-title">How BAER Is Designed</h2>

		<button onclick={() => toc?.close()}> Close </button>
	</div>

	<nav aria-label="Table of contents">
		<a
			href={base}
			aria-current={page.url.pathname === base ? 'page' : undefined}
			onclick={() => toc?.close()}
		>
			Overview
		</a>

		<ol>
			{#each chapters as [slug, title] (slug)}
				{@const href = `${base}${slug}/`}

				<li>
					<a
						{href}
						aria-current={page.url.pathname === href ? 'page' : undefined}
						onclick={() => toc?.close()}
					>
						{title}
					</a>
				</li>
			{/each}
		</ol>
	</nav>
</dialog>

{@render children()}

<style>
	button {
		padding: 0.4rem 0.8rem;
		border: 1px solid var(--color-border);
		background: var(--color-surface);
		color: var(--color-text);
		font: inherit;
		font-size: 0.9rem;
		cursor: pointer;
	}

	.toc-trigger {
		position: fixed;
		inset-block-start: 5rem;
		inset-inline-start: 50%;
		transform: translateX(-50%);
		z-index: 101;
	}

	dialog {
		box-sizing: border-box;
		inline-size: min(36rem, calc(100% - 2rem));
		max-block-size: calc(100dvh - 2rem);
		margin: auto;
		padding: 1.5rem;
		overflow: auto;
		border: 1px solid var(--color-border);
		background: var(--color-surface);
		color: var(--color-text);
	}

	dialog::backdrop {
		background: rgb(0 0 0 / 45%);
	}

	.toc-header {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1rem;
		padding-block-end: 1rem;
		margin-block-end: 1rem;
		border-bottom: 1px solid var(--color-border);
	}

	h2 {
		margin: 0;
		font-size: 1.25rem;
		font-weight: 600;
	}

	nav {
		font-size: 1rem;
	}

	ol {
		padding-inline-start: 2rem;
		margin-block-end: 0;
	}

	li {
		padding-block: 0.35rem;
	}

	a {
		color: var(--color-text);
	}

	a:hover {
		color: var(--color-accent);
	}

	a[aria-current='page'] {
		color: var(--color-accent);
		font-weight: 700;
	}

	button:focus-visible,
	a:focus-visible {
		outline: 2px solid var(--color-accent);
		outline-offset: 3px;
	}
</style>
