<script module>
	export const metadata = {
		id: 'sveltekit',
		title: 'SvelteKit'
	};
</script>

<script>
	import Technology from './Technology.svelte';
</script>

<Technology {...metadata} alternatives="React">
	{#snippet introduction()}
		<p>
			SvelteKit is an open-source web application framework built upon Svelte. It provides the
			foundation for BAER's presentation layer, routing, static document generation and interactive
			functionality.
		</p>
	{/snippet}

	{#snippet rationale()}
		<p>
			The web already provides three exceptionally powerful technologies: HTML, CSS and JavaScript.
			I believe that a web framework should enhance these technologies rather than obscure them
			behind unnecessary layers of abstraction.
		</p>

		<p>This is precisely where I consider Svelte superior to React.</p>

		<p>
			Svelte approaches the problem of building user interfaces primarily as a compilation problem.
			Instead of repeatedly constructing virtual representations of the document and reconciling
			them at runtime, Svelte generates targeted update logic during compilation.
		</p>

		<p>
			Why should the visitor's browser perform work that can be resolved during the development and
			build phases?
		</p>

		<p>
			Svelte's superiority extends beyond its rendering architecture. Its component model preserves
			the identity of HTML, CSS and JavaScript. Markup remains markup, styling remains styling, and
			behaviour remains behaviour. There is considerably less pressure to express everything through
			JavaScript abstractions.
		</p>

		<p>
			React's architectural approach has produced an enormous ecosystem of libraries, conventions
			and supplementary abstractions. I do not regard the existence of this ecosystem as evidence of
			architectural superiority. The necessity of introducing additional abstractions to manage
			existing complexity should itself be questioned.
		</p>

		<p>
			SvelteKit complements Svelte with an equally important architectural capability: freedom over
			how a web application is delivered.
		</p>

		<p>
			BAER's articles are authored using HTML, CSS and JavaScript and transformed into static
			documents during the build process. There is no architectural justification for generating the
			same article on a server every time someone requests it. Dynamic behaviour should be
			introduced where it serves a purpose, not imposed upon the entire application.
		</p>

		<p>
			I consider Svelte and SvelteKit a more elegant, coherent and technically convincing foundation
			for modern web development than React and its associated frameworks.
		</p>
	{/snippet}

	{#snippet tradeoffs()}
		<p>
			React enjoys considerably greater industry adoption, a larger ecosystem and a broader
			employment market.
		</p>

		<p>
			These advantages are largely organisational and commercial. They do not compensate for what I
			consider an inferior architectural model.
		</p>

		<p>
			I prefer to minimise the complexity of the software I maintain rather than maximise the number
			of third-party libraries available to me.
		</p>
	{/snippet}

	{#snippet furtherReading()}
		<li>
			<a href="https://svelte.dev/blog/virtual-dom-is-pure-overhead" target="_blank">
				Virtual DOM is pure overhead
			</a>
			— Rich Harris, 2018. A fundamental criticism of virtual DOM reconciliation and its supposed performance
			advantages.
		</li>

		<li>
			<a href="https://svelte.dev/blog/write-less-code" target="_blank"> Write less code </a>
			— Rich Harris, 2019. An examination of source code volume as an often neglected dimension of software
			complexity.
		</li>

		<li>
			<a href="https://2021.jamstackconf.com/talk/c17544108e71/transitional-apps/" target="_blank">
				Transitional Apps
			</a>
			Rich Harris, 2021. A presentation challenging the architectural conventions of modern web applications.
		</li>
	{/snippet}

	{#snippet projectInformation()}
		<dt>Website</dt>
		<dd>
			<a href="https://svelte.dev/docs/kit/introduction" target="_blank">svelte.dev</a>
		</dd>

		<dt>Source code</dt>
		<dd>
			<a href="https://github.com/sveltejs/kit" target="_blank"> github.com/sveltejs/kit </a>
		</dd>

		<dt>License</dt>
		<dd>
			<a href="https://github.com/sveltejs/kit/blob/main/LICENSE" target="_blank"> MIT </a>
		</dd>
	{/snippet}
</Technology>
