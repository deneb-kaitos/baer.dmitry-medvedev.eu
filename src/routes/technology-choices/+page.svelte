<script>
	import technologies from './technologies.json';
	import Technology from './Technology.svelte';

	/** @type {Record<string, string>} */
	const logos = import.meta.glob('./logos/*.svg', {
		eager: true,
		import: 'default',
		query: '?url&no-inline'
	});
</script>

<svelte:head>
	<title>Technology choices</title>
	<meta
		name="description"
		content="Why I value Svelte and SvelteKit, FreeBSD, Neovim and Zig, with further reading and ways to support their development."
	/>
</svelte:head>

<article>
	<h1>Technology choices</h1>

	<nav id="toc" aria-labelledby="toc-heading">
		<h2 id="toc-heading">Table of contents</h2>

		<ul>
			{#each technologies as { id, title } (id)}
				<li>
					<a href="#{id}">{title}</a>
				</li>
			{/each}
		</ul>
	</nav>

	<div class="technologies">
		{#each technologies as technology (technology.id)}
			<Technology {...technology} logo={logos[technology.logo]} />
		{/each}
	</div>
</article>

<style>
	article {
		display: grid;
		grid-template-areas:
			'title'
			'contents'
			'technologies'
			'credits';
		grid-template-columns: minmax(0, 1fr);
		gap: 2rem;
		padding-inline: 1rem;
	}

	h1 {
		grid-area: title;
	}

	nav {
		grid-area: contents;
	}

	.technologies {
		grid-area: technologies;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 28rem), 1fr));
		gap: 2rem;
	}

	nav ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.5rem;
		padding: 0;
		list-style: none;
	}
</style>
