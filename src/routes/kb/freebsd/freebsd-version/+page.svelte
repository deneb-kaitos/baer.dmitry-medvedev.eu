<script>
	import Code from '#lib/components/Code.svelte';

	let { data } = $props();
</script>

<article class="manpage">
	<section>
		<div class="section-title">NAME</div>
		<div class="section-content">
			<span class="command-name">freebsd-version</span> -- print the version and patch level of the installed
			sys- tem
		</div>
	</section>
	<section>
		<div class="section-title">SYNOPSIS</div>
		<div class="section-content">
			<span class="command-name">freebsd-version</span> [-<span class="flag">kru</span>] [-<span
				class="flag"
			>
				j
			</span> <span class="flag-argument">jail</span>]
		</div>
	</section>
	<section>
		<div class="section-title">DESCRIPTION</div>
		<div class="section-content">
			<p>
				The <span class="command-name">freebsd-version</span> utility makes a best effort to determine
				the version and patch level of the installed kernel and/or userland.
			</p>

			<ul class="common-flags">
				The following options are available:
				<li class="flag-doc">
					<div class="flag">-k</div>
					<div class="flag-argument"></div>
					<div class="flag-desc">
						Print the version and patch level of the installed kernel. Unlike uname(1), if a new
						kernel has been installed but the system has not yet rebooted, freebsd-version will
						print the version and patch level of the new kernel.
					</div>
				</li>
				<li class="flag-doc">
					<div class="flag">-r</div>
					<div class="flag-argument"></div>
					<div class="flag-desc">
						Print the version and patch level of the running kernel. Unlike uname(1), this is
						unaffected by environment variables.
					</div>
				</li>
				<li class="flag-doc">
					<div class="flag">-u</div>
					<div class="flag-argument"></div>
					<div class="flag-desc">
						Print the version and patch level of the installed userland. These are hardcoded into
						freebsd-version during the build.
					</div>
				</li>
				<li class="flag-doc">
					<div class="flag">-j</div>
					<div class="flag-argument">jail</div>
					<div class="flag-desc">
						Print the version and patch level of the installed userland in the given jail specified
						by jid or name. This option can be specified multiple times.
					</div>
				</li>
			</ul>

			<p>
				If several of the above options are specified, freebsd-version will print the installed
				kernel version first, then the running kernel version, next the userland version, and
				finally the userland version of the specified jails, on separate lines. If no option is
				specified, it will print the userland version only.
			</p>
		</div>
	</section>
	<section>
		<div class="section-title">IMPLEMENTATION NOTES</div>
		<div class="section-content">
			The freebsd-version utility should provide the correct answer in the vast majority of cases,
			including on systems kept up-to-date using freebsd-up- date(8), which does not update the
			kernel version unless the kernel itself was affected by the latest patch. To determine the
			name (and hence the location) of a custom kernel, the freebsd-version utility will attempt to
			parse /boot/defaults/loader.conf and /boot/loader.conf, looking for definitions of the kernel
			and bootfile variables, both with a default value of "kernel". It may however fail to locate
			the correct kernel if either or both of these variables are defined in a non-standard
			location, such as in /boot/loader.rc.
		</div>
	</section>
	<section>
		<div class="section-title">ENVIRONMENT</div>
		<div class="section-content kv">
			<div class="k">ROOT</div>
			<div class="v">
				Path to the root of the filesystem in which to look for loader.conf and the kernel.
			</div>
		</div>
	</section>
	<section>
		<div class="section-title">EXAMPLES</div>
		<div class="section-content">
			<p>To determine the version of the currently running userland:</p>

			<Code html={data.code['freebsd-version-u.sh']} />
			<Code html={data.code['freebsd-version-u.txt']} />

			<p>To inspect a system being repaired using a live system:</p>

			<Code html={data.code['ROOT_freebsd-version-ku.sh']} />
		</div>
	</section>
	<section>
		<div class="section-title">SEE ALSO</div>
		<div class="section-content">
			<a href="/kb/freebsd/uname">uname</a>
			<a href="/kb/freebsd/loader.conf">loader.conf</a>
		</div>
	</section>
	<section>
		<div class="section-title">HISTORY</div>
		<div class="section-content">The freebsd-version command appeared in FreeBSD 10.0.</div>
	</section>
	<section>
		<div class="section-title">AUTHORS</div>
		<div class="section-content">
			The freebsd-version utility and this manual page were written by Dag-Erling Smorgrav
			des@FreeBSD.org.
		</div>
	</section>
</article>

<style>
	.manpage {
		container: manpage / inline-size;
		display: grid;
		grid-auto-flow: row;
		gap: 1rem;

		& .command-name {
			font-weight: bold;
		}

		& .flag {
			font-weight: bold;
		}

		& .flag-argument {
			font-style: italic;
		}

		& > section {
			container: section / inline-size;
			display: grid;
			grid-template-areas:
				'section-title'
				'section-content';
			margin: 0;

			& > .section-title {
				grid-area: section-title;
			}

			& > .kv {
				display: grid;
				grid-template-areas: 'k v';
				gap: 0.5rem;

				& > .k {
					grid-area: k;
				}

				& > .v {
					grid-area: v;
				}
			}

			& > .section-content {
				grid-area: section-content;
				margin-left: 3rem;

				& > .common-flags {
					list-style-type: none;
					margin: 0;
					padding: 0;

					& > .flag-doc {
						display: grid;
						grid-template-areas: 'flag flag-argument flag-desc';
						grid-template-columns: 3rem 3rem 1fr;
						justify-items: center;
						align-items: center;
						gap: 0.5rem;

						& > .flag {
							grid-area: flag;
						}

						& > .flag-argument {
							grid-area: flag-argument;
						}

						& > .flag-desc {
							grid-area: flag-desc;
							margin-left: 3rem;
						}
					}
				}
			}
		}
	}
</style>
