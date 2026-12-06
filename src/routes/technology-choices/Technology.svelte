<script>
	import { withUtm } from '#lib/utils/withUtm.js';

	/**
	 * @type {{
	 *   id: string,
	 *   title: string,
	 *   logo: string,
	 *   website: string,
	 *   reading: { title: string, href: string }[],
	 *   description: string,
	 *   donation?: { title: string, href: string }
	 * }}
	 */
	let { id, title, logo, website, description, reading, donation } = $props();
</script>

<section {id} aria-labelledby={id + '-heading'}>
	<h2 id={id + '-heading'}>
		<a href={withUtm(website)} rel="external">
			<img src={logo} alt="" width="40" height="40" />
			{title}
		</a>
	</h2>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- The inline markup is authored in the bundled technologies.json file. -->
	<p class="description">{@html description}</p>
	<div class="reading">
		<h3>Further reading</h3>
		<ul>
			{#each reading as { title, href } (href)}
				<li><a href={withUtm(href)} target="_blank" rel="external noopener">{title}</a></li>
			{/each}
		</ul>
	</div>
	{#if donation}
		<p class="donation"><a href={withUtm(donation.href)} rel="external">{donation.title}</a></p>
	{/if}
</section>

<style>
	section {
		display: grid;
		grid-row: span 4;
		grid-template-rows: subgrid;
		grid-template-columns: minmax(0, 1fr);
		grid-template-areas:
			'heading'
			'description'
			'reading'
			'donation';
		row-gap: 0;
		scroll-margin-block-start: 5rem;
	}

	h2 {
		grid-area: heading;
		margin-block: 0;
	}

	.description {
		grid-area: description;
		margin-block: 1rem 0;
	}

	.reading {
		grid-area: reading;
		margin-block-start: 1rem;
	}
	.reading h3 {
		margin-block: 0;
	}
	.reading ul {
		margin-block: 0.5rem 0;
	}

	.donation {
		grid-area: donation;
		margin-block: 1rem 0;
	}

	.donation a {
		display: block;
		padding: 0.4em 0.75em;
		border-radius: 0.2rem;
		background-color: #f2cb68;
		color: #30230d;
		font-weight: 600;
	}

	.donation a:hover,
	.donation a:focus-visible {
		background-color: #edbd46;
	}

	h2 a {
		display: inline-flex;
		align-items: center;
		gap: 0.65em;
		color: inherit;
	}
	img {
		object-fit: contain;
		flex: none;
	}
</style>
