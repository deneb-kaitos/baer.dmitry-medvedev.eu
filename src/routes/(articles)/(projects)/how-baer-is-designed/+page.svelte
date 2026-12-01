<script>
	import chapters from './chapters.json';
	import { page } from '$app/state';

	const base = '/how-baer-is-designed/';
</script>

<ol>
	{#each chapters as { slug, title } (slug)}
		{@const href = `${base}${slug}/`}

		<li>
			<a {href} aria-current={page.url.pathname === href ? 'page' : undefined}>
				{title}
			</a>
		</li>
	{/each}
</ol>
