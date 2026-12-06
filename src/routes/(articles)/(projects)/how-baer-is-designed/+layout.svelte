<script>
	import { page } from '$app/state';
	import HeaderMenu from '#lib/components/header/HeaderMenu.svelte';
	import chapters from './chapters.json';

	/** @type {{children: import('svelte').Snippet}} */
	let { children } = $props();

	/** @type {HTMLDialogElement | undefined} */
	let toc = $state();

	const base = '/how-baer-is-designed/';
</script>

{#if page.url.pathname != base}
	<HeaderMenu>
		<button aria-haspopup="dialog" aria-controls="publication-toc" onclick={() => toc?.showModal()}>
			ToC
		</button>
	</HeaderMenu>
{/if}

<dialog id="publication-toc" bind:this={toc} aria-labelledby="toc-title">
	<div class="toc-header">
		<h2 id="toc-title">How BAER Is Designed</h2>

		<button onclick={() => toc?.close()}>Close</button>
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
			{#each chapters as { slug, title } (slug)}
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
		display: inline-block;
		justify-self: center;
		align-self: center;

		padding: 0.4rem 0.8rem;
		border: 1px solid var(--color-normal-border);
		background: var(--color-surface-bg);
		color: var(--color-surface-fg);

		font-family: var(--font-family);
		font-size: var(--font-navigation-size);
		font-weight: var(--font-navigation-weight);
		font-stretch: var(--font-navigation-stretch);
		line-height: var(--font-navigation-line-height);
		font-optical-sizing: auto;
		font-variation-settings: normal;

		cursor: pointer;
	}

	dialog {
		box-sizing: border-box;
		inline-size: min(36rem, calc(100% - 2rem));
		max-block-size: calc(100dvh - 2rem);
		margin: auto;
		padding: 1.5rem;
		overflow: auto;
		border: 1px solid var(--color-float-border);
		background-color: var(--color-float-bg);
		color: var(--color-float-fg);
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
		border-bottom: 1px solid var(--color-float-border);
	}
</style>
