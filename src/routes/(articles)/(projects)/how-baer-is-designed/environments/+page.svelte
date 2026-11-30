<article>
	<h1>Development and production environments</h1>

	<!--
		Editorial notes:
		- Corresponds to question 6 of the original discussion.
		- Explain the separation of development and production.
		- Emphasise the fundamentally different workloads
		  for which the two physical machines are optimised.
		- Do not reproduce hardware specifications or detailed
		  descriptions of either machine.
	-->

	<p>The two physical machines are optimised for fundamentally different workloads.</p>

	<table>
		<thead>
			<tr>
				<th></th>
				<th>Dell PowerEdge T640</th>
				<th>Dell PowerEdge R640</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<th scope="row">Purpose</th>
				<td>Development</td>
				<td>Production</td>
			</tr>
			<tr>
				<th scope="row">Optimisation</th>
				<td>Development tools, UI, interactive workloads</td>
				<td>Security, throughput, service isolation</td>
			</tr>
			<tr>
				<th scope="row">Responsibility</th>
				<td>Building BAER</td>
				<td>Serving BAER</td>
			</tr>
		</tbody>
	</table>

	<p>The environments are connected through the ZFS-based deployment mechanism.</p>

	<!--
		Do not explain the deployment mechanism here.
		Reference Chapter 8 — ZFS as a deployment mechanism.

		Related articles:
		- Dell PowerEdge T640 — Development Workstation.
		- Dell PowerEdge R640 — Router and Application Server.
	-->
</article>
