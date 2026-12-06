<script>
	import Code from '#lib/components/Code.svelte';

	let { data } = $props();
</script>

<article lang="en">
	<header>
		<h1>Upgrading the shared FreeBSD base for 20 thin jails on my R640</h1>
		<p>
			After upgrading my R640 to FreeBSD 15.1-RELEASE-p8, I wanted to know whether its thin jails
			also needed an update. The jails share the host’s running kernel, but their base binaries and
			libraries come from a separate ZFS dataset. Upgrading that userland took one package
			transaction for all twenty jails.
		</p>
		<p>
			I ran these commands on the R640 host. The paths belong to my installation. On another host
			with the same shared-base layout, substitute the path and ZFS dataset name of your jail
			profile.
		</p>
	</header>

	<section>
		<h2>1. Compare the host and profile versions</h2>

		<p>
			Check the host’s installed kernel, running kernel and userland to establish which parts of the
			host have reached p8.
		</p>

		<Code html={data.code['host-version.sh']} />
		<Code html={data.code['host-version.txt']} />

		<p>
			All three host components reported p8. The running kernel was therefore already at p8 for
			every jail on the R640.
		</p>

		<p>
			Run the shared profile’s own copy of <code>freebsd-version</code> to read the userland version supplied
			to its jails.
		</p>

		<Code html={data.code['profile-version.sh']} />
		<Code html={data.code['profile-version.txt']} />

		<p>
			The shared profile was still at p7. This identified the filesystem that needed the update.
		</p>

		<p>
			Before using pkgbase to upgrade it, check that the profile’s package database tracks
			<code>FreeBSD-runtime</code>. The <code>-r</code> option gives the host’s <code>pkg</code>
			the profile directory as its target root.
		</p>

		<Code html={data.code['query-runtime.sh']} />
		<Code html={data.code['query-runtime.txt']} />

		<p>
			The database contained the p7 runtime package. The host’s package manager could therefore
			perform the upgrade directly against the profile.
		</p>
	</section>

	<section>
		<h2>2. Make the profile writable</h2>

		<p>
			Check the dataset’s <code>readonly</code> property and its source. Both values matter when restoring
			the original setting after the upgrade.
		</p>

		<Code html={data.code['get-readonly.sh']} />
		<Code html={data.code['get-readonly.txt']} />

		<p>
			The recorded row shows that the dataset was read-only on the host. The value was set locally
			on this dataset, so restoring the original setting means setting <code>readonly</code> back to
			<code>on</code> locally.
		</p>

		<p>
			Make the dataset writable so <code>pkg</code> can update its catalogues, package database and installed
			files.
		</p>

		<Code html={data.code['make-profile-writable.sh']} />

		<p>
			This command is silent on success. In the recorded run it was joined to the catalogue update
			with <code>&amp;&amp;</code>, so the catalogue update below only began after ZFS returned
			success.
		</p>
	</section>

	<section>
		<h2>3. Update the catalogues and upgrade the shared base</h2>

		<p>
			Refresh the repository catalogues for the profile. I ran this as an explicit step before the
			upgrade.
		</p>

		<Code html={data.code['pkg-update.sh']} />
		<Code html={data.code['pkg-update.txt']} />

		<p>
			All four catalogues were current. This output describes the local repository metadata. The
			next command compares the profile’s installed packages against that metadata.
		</p>

		<p>
			Upgrade the packages installed in the same profile root. Review the proposed transaction
			before entering <kbd>y</kbd>.
		</p>

		<Code html={data.code['pkg-upgrade.sh']} />
		<Code html={data.code['pkg-upgrade.txt']} />

		<p>
			The catalogue check appears twice because the upgrade performs its own check. The transaction
			fetched 11 MiB, found zero conflicts and extracted four p8 packages into the shared profile.
			The runtime advanced from p7 and the utilities from p4. The last recorded line is the
			manual-page trigger.
		</p>

		<p>
			After <code>pkg</code> returns to the shell, restore the original local read-only setting. Keep
			this as a separate command so it also runs if the upgrade is declined or fails.
		</p>

		<Code html={data.code['restore-profile-readonly.sh']} />

		<p>
			This was the final line of the command block. ZFS is silent on success. The session contains
			no subsequent readback of the property.
		</p>
	</section>

	<section>
		<h2>4. Identify the jails that use the upgraded files</h2>

		<p>
			Before restarting services, list the active mounts of the updated profile. In my layout, the
			jail name is the path component directly before <code>/root/.base</code>. Extracting that
			component works for both the datacenter and DMZ directory trees.
		</p>

		<Code html={data.code['list-thin-jails.sh']} />
		<Code html={data.code['list-thin-jails.txt']} />

		<p>
			All twenty jails mounted the same profile, including <code>haproxy_dmz</code> under
			<code>/jails/dmz/nodes/</code>. The single package transaction had supplied the updated base
			files to all of them.
		</p>
	</section>

	<section>
		<h2>5. Restart the jails</h2>

		<p>
			Restart the host’s jail service so processes start with the upgraded binaries and libraries.
			This command acts on the host’s configured jail set. Its stop phase precedes its start phase,
			so DNS, HAProxy and the other jail-hosted services have overlapping downtime.
		</p>

		<Code html={data.code['restart-jails.sh']} />
		<Code html={data.code['restart-jails.txt']} />

		<p>
			Both lines contain the same twenty jail names found in the mount list. The jail service
			reported starting <code>dns_pg_001</code> first and <code>haproxy_dmz</code> last. That completed
			the jail restart against the upgraded shared base without another R640 reboot.
		</p>
	</section>
</article>
