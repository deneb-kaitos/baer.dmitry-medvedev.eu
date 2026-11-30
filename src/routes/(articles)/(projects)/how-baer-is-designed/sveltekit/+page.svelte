<article>
	<h1>Why SvelteKit</h1>

	<!--
		Editorial notes:
		- Corresponds to questions 7 and 8 of the original discussion.
		- Concentrate on architectural characteristics rather than
		  comparative framework benchmarks.
		- Maintain a deliberately opinionated perspective.
		- Distinguish Svelte from SvelteKit precisely:
		  Svelte provides the compiler;
		  SvelteKit provides the application framework.
		- Do not duplicate the Technology Choices article.
	-->

	<ul>
		<li>
			<strong>HTML-first philosophy.</strong>
			Proximity to native web technologies.
		</li>
		<li>
			<strong>Compilation.</strong>
			Moving work from runtime to compile time.
		</li>
		<li>
			<strong>Minimal abstraction.</strong>
			Avoiding unnecessary framework-specific mechanisms and boilerplate.
		</li>
		<li>
			<strong>Performance.</strong>
			Efficient generated code and targeted DOM operations.
		</li>
		<li>
			<strong>Architectural flexibility.</strong>
			Static generation without sacrificing interactivity.
		</li>
	</ul>

	<h2>Execution model</h2>

	<table>
		<thead>
			<tr>
				<th>Where</th>
				<th>Responsibility</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Build environment</td>
				<td> Prerendering, component composition, resource generation and compression </td>
			</tr>
			<tr>
				<td>Browser</td>
				<td>Navigation and interactivity</td>
			</tr>
			<tr>
				<td>Production server</td>
				<td>Static content delivery</td>
			</tr>
		</tbody>
	</table>

	<p>Neither Node.js nor a SvelteKit application server is required in production.</p>

	<h2>Further reading</h2>

	<ul>
		<li>
			<a
				href="https://github.com/sveltejs/svelte/discussions/10085"
				target="_blank"
				rel="noopener noreferrer"
			>
				Rich Harris — Svelte Tenets
			</a>
		</li>
		<li>
			<a
				href="https://svelte.dev/blog/virtual-dom-is-pure-overhead"
				target="_blank"
				rel="noopener noreferrer"
			>
				Virtual DOM is pure overhead
			</a>
		</li>
		<li>
			<a href="https://svelte.dev/blog/write-less-code" target="_blank" rel="noopener noreferrer">
				Write less code
			</a>
		</li>
		<li>
			<a
				href="https://2025.stateofjs.com/en-US/libraries/"
				target="_blank"
				rel="noopener noreferrer"
			>
				State of JavaScript 2025
			</a>
		</li>
	</ul>

	<!--
		Related article:
		- Technology Choices — SvelteKit.

		No additional measurements are required.
		Actual BAER performance measurements belong in Chapter 10.
	-->
</article>
