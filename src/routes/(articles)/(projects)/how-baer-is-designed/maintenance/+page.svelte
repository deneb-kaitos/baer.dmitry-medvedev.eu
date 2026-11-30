<article>
	<h1>Maintenance</h1>

	<!--
		Editorial notes:
		- Corresponds to question 22 of the original discussion.
		- Describe the actual software maintenance procedure.
		- Emphasise the absence of a dedicated production
		  application runtime requiring maintenance.
		- Do not provide a comprehensive description of
		  FreeBSD package management or Poudriere.
	-->

	<h2>Software maintenance</h2>

	<p>
		FreeBSD packages are built using Poudriere on the T640 and distributed through my private
		package repository. Software updates are performed using a script when necessary.
	</p>

	<!--
		Information to collect:
		- Actual package distribution network.
		- Verify whether package distribution takes place
		  over a dedicated VXLAN.
		- Actual software update script.

		Do not describe the dedicated VXLAN as an established
		fact until its existence and purpose have been verified.
	-->

	<h2>Application maintenance</h2>

	<p>BAER requires no dedicated production application runtime to maintain.</p>

	<!--
		Related article:
		- FreeBSD Package Management with Poudriere.

		The configuration and operation of Poudriere,
		package building and repository management
		belong in the related article.
	-->
</article>
