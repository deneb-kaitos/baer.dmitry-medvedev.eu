<script module>
	export const metadata = {
		id: 'freebsd',
		title: 'FreeBSD'
	};
</script>

<script>
	import Technology from './Technology.svelte';
</script>

<Technology {...metadata} alternatives="Linux or Windows">
	{#snippet introduction()}
		<p>
			FreeBSD is an open-source, Unix-like operating system descended from the Berkeley Software
			Distribution (BSD). It provides the operating system foundation for BAER's independently
			operated development and production infrastructure.
		</p>
	{/snippet}

	{#snippet rationale()}
		<p>
			An operating system should be a coherent engineering product, not merely an assembly of
			independently developed software components.
		</p>

		<p>This is one of the fundamental reasons why I consider FreeBSD superior to Linux.</p>

		<p>
			Linux, strictly speaking, is a kernel. What is commonly referred to as a Linux operating
			system is a distribution assembled from the Linux kernel, system libraries, utilities, package
			management systems and numerous other independently developed projects.
		</p>

		<p>
			FreeBSD, by contrast, is developed as a complete operating system. Its kernel, system
			libraries, essential utilities and documentation are maintained within a coordinated project.
		</p>

		<p>
			The architectural distinction between the base system and third-party software is particularly
			valuable. Installing an application should not be conceptually equivalent to modifying the
			operating system itself.
		</p>

		<p>
			FreeBSD's approach to system engineering is characterised by coherence, predictability and
			continuity. These qualities are considerably more important to me than the rate at which new
			technologies are introduced.
		</p>

		<p>Two technologies deserve particular attention: Jails and ZFS.</p>

		<p>
			Jails represent an elegant approach to operating-system-level isolation. Integrated into
			FreeBSD since 2000, they provide a mature mechanism for constructing isolated service
			environments without introducing the complexity and resource requirements of hardware
			virtualisation.
		</p>

		<p>
			ZFS fundamentally changes how storage can be understood and operated. Data integrity,
			snapshots, replication, compression and filesystem management are provided through a coherent
			architecture rather than a collection of separate storage management tools.
		</p>

		<p>
			BAER's deployment infrastructure makes extensive use of these capabilities. Website releases
			are captured as ZFS snapshots, replicated between servers and published as immutable
			filesystem states. Individual infrastructure services operate within isolated jails.
		</p>

		<p>
			Linux offers comparable functionality, but the availability of individual capabilities is not
			equivalent to their coherent integration into an operating system.
		</p>

		<p>
			Windows represents an even less attractive proposition. I regard the proprietary nature of its
			core operating system, its licensing model and its increasing integration with
			vendor-controlled services as incompatible with the principles of infrastructure autonomy.
		</p>

		<p>
			An operating system is the foundation upon which everything else depends. I prefer a
			foundation that I can inspect, modify, understand and operate independently.
		</p>

		<p>
			FreeBSD is not simply my preferred operating system. I consider it a superior example of
			operating system engineering.
		</p>
	{/snippet}

	{#snippet tradeoffs()}
		<p>
			FreeBSD receives considerably less attention from hardware manufacturers and commercial
			software vendors than Linux or Windows.
		</p>

		<p>
			Its smaller ecosystem occasionally requires additional engineering effort. I regard this as an
			acceptable price for architectural consistency, transparency and independence.
		</p>

		<p>Market dominance is not a measure of engineering excellence.</p>
	{/snippet}

	{#snippet furtherReading()}
		<li>
			<a href="https://vermaden.wordpress.com/2020/09/07/quare-freebsd/" target="_blank">
				Quare FreeBSD?
			</a>
			— Vermaden, 2020. An extensive, experience-based examination of the technical and philosophical
			reasons for choosing FreeBSD.
		</li>

		<li>
			<a href="https://docs.freebsd.org/en/articles/explaining-bsd/" target="_blank">
				Explaining BSD
			</a>
			— The FreeBSD Project. An explanation of the historical, organisational and architectural distinctions
			between BSD and Linux.
		</li>

		<li>
			<a href="https://www.over-yonder.net/~fullermd/rants/bsd4linux/08" target="_blank">
				BSD for Linux Users — Design Philosophies
			</a>
			— Matthew D. Fuller. An insightful examination of the underlying engineering philosophies of BSD
			and Linux.
		</li>
	{/snippet}

	{#snippet projectInformation()}
		<dt>Website</dt>
		<dd>
			<a href="https://www.freebsd.org/" target="_blank">freebsd.org</a>
		</dd>

		<dt>Source code</dt>
		<dd>
			<a href="https://cgit.freebsd.org/src/" target="_blank">cgit.freebsd.org/src</a>
		</dd>

		<dt>License</dt>
		<dd>
			<a href="https://www.freebsd.org/internal/software-license/" target="_blank">
				Predominantly BSD licenses
			</a>, with individual components distributed under other open-source licenses.
		</dd>
	{/snippet}
</Technology>
