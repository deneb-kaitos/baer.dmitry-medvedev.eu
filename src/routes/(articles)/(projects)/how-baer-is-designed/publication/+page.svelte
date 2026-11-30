<article>
	<h1>Build and publication workflow</h1>

	<!--
		Editorial notes:
		- Corresponds to questions 11 and 13 of the original discussion.
		- Demonstrate the complete workflow from authoring
		  an article in Neovim to making it publicly accessible.
		- Prefer a concise visualisation over lengthy explanations.
		- Use the actual build and publication commands.
		- Do not duplicate the technical description of
		  the ZFS deployment mechanism in Chapter 8.
	-->

	<h2>Workflow</h2>

	<!--
		Visualisation:
		- Article authoring in Neovim.
		- SvelteKit build.
		- Prerendering and compression.
		- ZFS snapshot creation.
		- Incremental replication from T640 to R640.
		- Publication.
		- Public availability.

		Verify the exact sequence against the actual scripts.

		Implementation:
		- D3.js for graphical geometry.
		- Svelte for SVG rendering.
		- Generate the visualisation during prerendering.
	-->

	<h2>Execution time</h2>

	<table>
		<thead>
			<tr>
				<th>Operation</th>
				<th>Duration</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>SvelteKit build, prerendering and compression</td>
				<td>To be measured</td>
			</tr>
			<tr>
				<td>ZFS snapshot creation</td>
				<td>To be measured</td>
			</tr>
			<tr>
				<td>Incremental replication</td>
				<td>To be measured</td>
			</tr>
			<tr>
				<td>Publication</td>
				<td>To be measured</td>
			</tr>
			<tr>
				<th scope="row">Total</th>
				<td>To be measured</td>
			</tr>
		</tbody>
	</table>

	<!--
		Information to collect:
		- Actual build commands.
		- Actual deployment and publication commands.
		- Execution duration of each operation.
		- Total execution duration.

		All measurements must reflect the actual BAER workflow.
		Do not use estimated or hypothetical execution times.

		Related chapter:
		- Chapter 8 — ZFS as a deployment mechanism.
	-->
</article>
