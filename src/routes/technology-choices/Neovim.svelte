<script module>
	export const metadata = {
		id: 'nvim',
		title: 'Neovim'
	};
</script>

<script>
	import Technology from './Technology.svelte';
</script>

<Technology {...metadata} alternatives="Visual Studio Code">
	{#snippet introduction()}
		<p>
			Neovim is an open-source, extensible text editor descended from Vim, which continues the
			tradition established by vi in the 1970s.
		</p>

		<p>
			It is my principal environment for software development, technical writing and infrastructure
			administration.
		</p>
	{/snippet}

	{#snippet rationale()}
		<p>
			For a software engineer, a text editor is not merely another application. It is an instrument
			through which ideas are transformed into formal expressions.
		</p>

		<p>The quality of that instrument matters.</p>

		<p>
			I consider the editing model inherited from vi fundamentally superior to the editing model
			employed by conventional text editors, including Visual Studio Code.
		</p>

		<p>
			The defining characteristic of Neovim is neither its terminal interface nor its extensive use
			of the keyboard. It is the existence of a composable language for manipulating text.
		</p>

		<p>
			Conventional editors primarily expose functionality through individual commands and keyboard
			shortcuts. The vi editing model instead provides a vocabulary consisting of operators,
			motions, text objects and modifiers.
		</p>

		<p>Consider the following expressions:</p>

		<dl>
			<dt><code>dw</code></dt>
			<dd>Delete to the beginning of the next word.</dd>

			<dt><code>d3w</code></dt>
			<dd>Delete across three word motions.</dd>

			<dt><code>diw</code></dt>
			<dd>Delete the inner word.</dd>

			<dt><code>ciw</code></dt>
			<dd>Change the inner word.</dd>

			<dt><code>ci"</code></dt>
			<dd>Change the contents of a quoted expression.</dd>

			<dt><code>dap</code></dt>
			<dd>Delete a paragraph.</dd>
		</dl>

		<p>
			These are not arbitrary keyboard shortcuts. They are expressions constructed according to a
			coherent grammar.
		</p>

		<p>The distinction is profound.</p>

		<p>
			Learning another operator or text object does not merely provide access to another command. It
			expands the possibilities of the entire vocabulary already acquired.
		</p>

		<p>
			The expressive power of the editor increases through composition rather than accumulation.
		</p>

		<p>
			Visual Studio Code approaches software development from a different direction. It provides an
			extensively integrated graphical environment, augmented by extensions, menus, panels, commands
			and configurable shortcuts.
		</p>

		<p>
			Neovim provides something I consider considerably more valuable: the primitives from which a
			development environment can be constructed.
		</p>

		<p>
			Its Lua interface, Language Server Protocol support, programmable key mappings and plugin
			architecture allow the editor to be adapted to the engineer rather than requiring the engineer
			to adapt to a predetermined working environment.
		</p>

		<p>
			Its ability to operate directly within a terminal also makes it a natural component of a Unix
			working environment. Local development, remote administration and technical writing can share
			the same editing model.
		</p>

		<p>There is another aspect that I consider particularly important: longevity.</p>

		<p>
			The fundamental concepts of vi have survived decades of technological change. Hardware
			architectures, operating systems, programming languages, graphical environments and
			development methodologies have changed dramatically, yet the underlying editing language
			remains relevant.
		</p>

		<p>
			Learning Neovim is therefore not simply an investment in a particular software product. It is
			an investment in a durable technical skill.
		</p>

		<p>
			I would rather spend years mastering a powerful instrument than repeatedly adapt to successive
			generations of development environments designed around immediate accessibility.
		</p>

		<p>
			This philosophy also influences the design of BAER itself, particularly its emphasis on
			keyboard-oriented interaction.
		</p>
	{/snippet}

	{#snippet tradeoffs()}
		<p>
			Neovim requires learning, practice and an understanding of the tools from which a development
			environment is constructed.
		</p>

		<p>Visual Studio Code offers a lower barrier to entry. Neovim offers a higher ceiling.</p>

		<p>I consider the latter considerably more important.</p>

		<p>
			Ease of learning and efficiency of use are different properties. An instrument intended for
			daily professional use should primarily be evaluated by what can be achieved after mastering
			it, not by how quickly an inexperienced user can become acquainted with it.
		</p>
	{/snippet}

	{#snippet furtherReading()}
		<li>
			<a href="https://danielmiessler.com/blog/vim" target="_blank">Learn Vim For the Last Time</a>
			- A tutorial and primer that teaches Vim as language instead of commands
		</li>

		<li>
			<a href="https://ismail.badawi.io/blog/the-compositional-nature-of-vim/" target="_blank">
				The Compositional Nature of Vim
			</a>
			&mdash; Ismail Badawi, 2014. An excellent explanation of the compositional architecture of Vim's
			editing language.
		</li>

		<li>
			<a href="https://blog.erw.dk/2014/10/31/the-essence-of-vi/" target="_blank">
				The Essence of vi
			</a>
			&mdash; Erik Ramsgaard Wognsen, 2014. An exploration of the fundamental principles that distinguish
			vi from conventional text editors.
		</li>

		<li>
			<a href="https://www.moolenaar.net/vim.html" target="_blank">
				Seven habits of effective text editing
			</a>
			&mdash; Bram Moolenaar, 2000. An enduring examination of effective text editing by the creator of
			Vim.
		</li>

		<li>
			<a href="https://neovim.io/charter/" target="_blank">Neovim Vision</a>
			— The Neovim Project. Its engineering principles, architectural objectives and deliberately established
			non-goals.
		</li>
	{/snippet}

	{#snippet projectInformation()}
		<dt>Website</dt>
		<dd>
			<a href="https://neovim.io/">neovim.io</a>
		</dd>

		<dt>Source code</dt>
		<dd>
			<a href="https://github.com/neovim/neovim"> github.com/neovim/neovim </a>
		</dd>

		<dt>License</dt>
		<dd>Apache 2.0, with inherited portions distributed under the Vim license.</dd>
	{/snippet}
</Technology>
