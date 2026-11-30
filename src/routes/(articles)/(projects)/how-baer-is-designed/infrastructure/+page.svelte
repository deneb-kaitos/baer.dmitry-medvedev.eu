<article>
	<h1>Infrastructure requirements</h1>

	<!--
		Editorial notes:
		- Corresponds to questions 2 and 3 of the original discussion.
		- Focus exclusively on actual production dependencies.
		- Demonstrate that BAER requires neither dedicated hardware
		  nor dedicated application services.
		- Do not reproduce the entire homelab inventory.
		- Exclude the T640, PostgreSQL, Kea and development tools
		  from the production dependencies.
	-->

	<p>
		BAER does not require dedicated production hardware or application services. It reuses existing
		infrastructure.
	</p>

	<h2>Production infrastructure</h2>

	<table>
		<thead>
			<tr>
				<th>Component</th>
				<th>Responsibility</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Dell PowerEdge R640</td>
				<td>Router and production host</td>
			</tr>
			<tr>
				<td>FreeBSD</td>
				<td>Operating system</td>
			</tr>
			<tr>
				<td>Nginx</td>
				<td>Static content delivery</td>
			</tr>
			<tr>
				<td>HAProxy</td>
				<td>TLS termination and request routing</td>
			</tr>
			<tr>
				<td>IPFW</td>
				<td>Traffic filtering</td>
			</tr>
			<tr>
				<td>ZFS</td>
				<td>Storage and release management</td>
			</tr>
			<tr>
				<td>Hetzner DNS</td>
				<td>Public DNS</td>
			</tr>
			<tr>
				<td>IPv4/IPv6 update scripts</td>
				<td>Dynamic DNS updates</td>
			</tr>
			<tr>
				<td>TLS certificates</td>
				<td>Transport encryption</td>
			</tr>
			<tr>
				<td>Monitoring infrastructure</td>
				<td>Observability</td>
			</tr>
		</tbody>
	</table>

	<h2>Resource consumption</h2>

	<!--
		Information to collect:
		- Actual CPU consumption.
		- Actual memory consumption.
		- Actual storage consumption.
		- Actual network bandwidth consumption.

		Measurement conditions:
		- Idle.
		- Under controlled load.

		Measurement methodology must be established separately.
		BAER-specific resource consumption must be distinguished
		from the consumption of shared infrastructure.

		Visualisation:
		- Use actual recorded measurements stored in JSON files.
		- Use D3.js for data processing and graphical geometry.
		- Use Svelte for SVG rendering.
		- Generate visualisations during prerendering wherever possible.
		- No Grafana screenshots.
		- No runtime dependency on monitoring services.

		Related article:
		- My Homelab.
	-->
</article>
