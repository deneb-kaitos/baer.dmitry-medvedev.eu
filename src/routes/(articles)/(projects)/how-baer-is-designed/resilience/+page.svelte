<article>
	<h1>Resilience and external dependencies</h1>

	<!--
		Editorial notes:
		- Corresponds to questions 20 and 21 of the original discussion.
		- Describe the actual resilience mechanisms and limitations.
		- Distinguish financial constraints from architectural decisions.
		- Do not portray the absence of redundancy or independent
		  backups as a deliberate architectural preference.
		- Do not describe hypothetical or unimplemented mechanisms.
	-->

	<h2>Resilience</h2>

	<table>
		<thead>
			<tr>
				<th>Failure or dependency</th>
				<th>Current situation</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Storage</td>
				<td>ZFS data integrity and snapshots</td>
			</tr>
			<tr>
				<td>Independent backups</td>
				<td>None</td>
			</tr>
			<tr>
				<td>Electricity</td>
				<td>No sustained outage protection</td>
			</tr>
			<tr>
				<td>Internet connectivity</td>
				<td>No redundant connection</td>
			</tr>
			<tr>
				<td>Production server</td>
				<td>No automatic failover</td>
			</tr>
		</tbody>
	</table>

	<p>
		The absence of redundancy and independent backups is a financial constraint, not an
		architectural preference.
	</p>

	<!--
		Explain that independent backups would require
		additional hardware and storage capacity that
		I currently cannot afford.

		Do not equate ZFS snapshots with independent backups.
	-->

	<h2>External dependencies</h2>

	<ul>
		<li>Internet service provider.</li>
		<li>Hetzner — domain registration and public DNS.</li>
		<li>Certificate authority.</li>
	</ul>

	<p>No external computing, storage or application services are required.</p>
</article>
