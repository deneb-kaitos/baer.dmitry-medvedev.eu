<script>
	/**
	 * @type {{
	 *   id: string,
	 *   title: string,
	 *   alternatives: string,
	 *   introduction: import('svelte').Snippet,
	 *   rationale: import('svelte').Snippet,
	 *   tradeoffs: import('svelte').Snippet,
	 *   furtherReading: import('svelte').Snippet,
	 *   projectInformation: import('svelte').Snippet
	 * }}
	 */
	let {
		id,
		title,
		alternatives,
		introduction,
		rationale,
		tradeoffs,
		furtherReading,
		projectInformation
	} = $props();
</script>

<section {id}>
	<h2>{title}</h2>

	{@render introduction()}

	<h3>Why {title} rather than {alternatives}?</h3>

	{@render rationale()}

	<h3>Trade-offs</h3>

	{@render tradeoffs()}

	<h3>Further reading</h3>

	<ul>
		{@render furtherReading()}
	</ul>

	<h3>Project information</h3>

	<dl>
		{@render projectInformation()}
	</dl>
</section>
