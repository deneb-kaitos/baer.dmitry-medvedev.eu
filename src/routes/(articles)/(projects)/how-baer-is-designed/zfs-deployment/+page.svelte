<article>
	<h1>ZFS as a deployment mechanism</h1>

	<!--
		Editorial notes:
		- Corresponds to questions 12 and 14 of the original discussion.
		- Demonstrate how native FreeBSD and ZFS mechanisms
		  eliminate the need for a dedicated deployment platform.
		- Concentrate on the actual BAER implementation.
		- Do not provide a general introduction to ZFS.
	-->

	<p>
		FreeBSD already provides the mechanisms necessary to deploy BAER. No dedicated deployment
		platform is required.
	</p>

	<ul>
		<li>
			<strong>Simplicity.</strong>
			Snapshots, SSH replication and symbolic links.
		</li>
		<li>
			<strong>Speed.</strong>
			Incremental replication of changed blocks.
		</li>
		<li>
			<strong>Consistency.</strong>
			Immutable release snapshots.
		</li>
		<li>
			<strong>Reliability.</strong>
			Replication failures do not affect the published release.
		</li>
		<li>
			<strong>Security.</strong>
			Encrypted replication over SSH.
		</li>
		<li>
			<strong>Rollback.</strong>
			Publication of a previous snapshot.
		</li>
		<li>
			<strong>Cost.</strong>
			€0 in additional software expenditure.
		</li>
	</ul>

	<h2>Deployment architecture</h2>

	<!--
		Visualisation:
		- Development host: T640.
		- Production host: R640.
		- Source and destination ZFS datasets.
		- Release snapshots.
		- Incremental replication over SSH.
		- Symbolic link referencing the published snapshot.
		- Nginx document root.

		Use actual dataset names and filesystem paths.

		Implementation:
		- D3.js for graphical geometry.
		- Svelte for SVG rendering.
		- Generate the visualisation during prerendering.
	-->

	<h2>Replication</h2>

	<!--
		Include selected excerpts from the actual deployment script.

		Demonstrate:
		- Release snapshot creation.
		- Incremental replication.
		- Handling of replication failures.
	-->

	<h2>Publication</h2>

	<!--
		Include selected excerpts from the actual publication script.

		Demonstrate how the replicated snapshot becomes
		the document root served by Nginx.

		Verify whether symbolic link replacement is atomic
		before claiming uninterrupted content delivery.
	-->

	<h2>Rollback</h2>

	<!--
		Demonstrate how a previous release snapshot
		can be published again.

		Use the actual rollback procedure.
		Do not assume the existence of an automated
		rollback mechanism.
	-->

	<p>
		<strong>
			Deployment is a filesystem operation rather than a separate software engineering problem.
		</strong>
	</p>

	<!--
		Information to collect:
		- Actual source and destination dataset names.
		- Actual filesystem paths.
		- Deployment script.
		- Publication script.
		- Rollback procedure.
		- Evidence of atomic publication.
		- Behaviour in the event of replication failure.

		Related article:
		- ZFS-Based Deployment.
	-->
</article>
