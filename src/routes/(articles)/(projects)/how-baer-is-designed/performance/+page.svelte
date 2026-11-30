<article>
	<h1>Page weight and performance</h1>

	<!--
		Editorial notes:
		- Corresponds to question 17 of the original discussion.
		- Demonstrate the resource efficiency of BAER.
		- Present actual measurements of the implemented website.
		- Do not include comparative application framework benchmarks.
		- Distinguish transferred resource sizes from
		  uncompressed resource sizes.
	-->

	<h2>Page weight</h2>

	<table>
		<thead>
			<tr>
				<th>Measurement</th>
				<th>Result</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Initial page transfer size</td>
				<td>To be measured</td>
			</tr>
			<tr>
				<td>HTML</td>
				<td>To be measured</td>
			</tr>
			<tr>
				<td>CSS</td>
				<td>To be measured</td>
			</tr>
			<tr>
				<td>JavaScript</td>
				<td>To be measured</td>
			</tr>
			<tr>
				<td>Fonts</td>
				<td>To be measured</td>
			</tr>
		</tbody>
	</table>

	<h2>Compression efficiency</h2>

	<table>
		<thead>
			<tr>
				<th>Measurement</th>
				<th>Result</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Brotli compression efficiency</td>
				<td>To be measured</td>
			</tr>
			<tr>
				<td>Gzip compression efficiency</td>
				<td>To be measured</td>
			</tr>
		</tbody>
	</table>

	<h2>Subsequent navigation</h2>

	<!--
		Measure navigation with a populated browser cache.

		Distinguish newly transferred resources from
		resources already available in the browser cache.
	-->

	<!--
		Visualisation:
		- Resource size distribution by resource type.
		- Uncompressed, Brotli-compressed and Gzip-compressed
		  resource sizes.
		- Initial page load versus subsequent navigation.

		Implementation:
		- Actual recorded measurements stored in JSON files.
		- D3.js for data processing and graphical geometry.
		- Svelte for SVG rendering.
		- Generate visualisations during prerendering.
		- No screenshots of browser developer tools.

		Information to collect:
		- Initial page transfer size.
		- Individual resource sizes by type.
		- Uncompressed and compressed resource sizes.
		- Brotli and Gzip compression ratios.
		- Resource transfers during subsequent navigation
		  with a populated browser cache.

		Establish a reproducible measurement methodology
		before collecting the data.

		Do not invent measurements or use theoretical estimates.
	-->
</article>
