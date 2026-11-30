<article>
	<h1>Articles as web documents</h1>

	<!--
		Editorial notes:
		- Corresponds to questions 9 and 10 of the original discussion.
		- Explain the decision to author articles directly
		  using native web technologies.
		- Emphasise the freedom to adapt presentation and
		  functionality to the subject matter of each article.
		- Explain the organisation of articles using
		  SvelteKit route groups.
	-->

	<p>
		Every article is authored directly as a Svelte page using HTML, CSS and, where necessary,
		JavaScript.
	</p>

	<ul>
		<li>
			<strong>Structure.</strong>
			Precise control over semantic HTML.
		</li>
		<li>
			<strong>Presentation.</strong>
			Individual layouts adapted to the subject matter.
		</li>
		<li>
			<strong>Functionality.</strong>
			Article-specific interactions and visualisations.
		</li>
		<li>
			<strong>SEO.</strong>
			Explicitly authored metadata.
		</li>
		<li>
			<strong>Direct authoring.</strong>
			No intermediary Markdown format or conversion layer.
		</li>
	</ul>

	<p>The closer to the native technologies of the web, the better.</p>

	<h2>Content organisation</h2>

	<p>
		Articles are organised using SvelteKit route groups. Cross-references between articles are
		authored manually.
	</p>

	<!--
		Information to collect:
		- Actual source directory tree.

		Include a concise excerpt demonstrating:
		- Organisation of articles using route groups.
		- Independently addressable chapters.
		- Separation of article-specific content from shared layouts.

		Use the actual repository structure rather than
		an illustrative or hypothetical directory tree.
	-->

	<h2>Further reading</h2>

	<ul>
		<li>
			<a
				href="https://svelte.dev/docs/kit/advanced-routing#Advanced-layouts"
				target="_blank"
				rel="noopener noreferrer"
			>
				SvelteKit — Advanced routing
			</a>
		</li>
	</ul>
</article>
