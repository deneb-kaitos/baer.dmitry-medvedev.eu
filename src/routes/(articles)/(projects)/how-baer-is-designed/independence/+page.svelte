<script>
	import { withUtm } from '#lib/utils/withUtm.js';
</script>

<svelte:head>
	<title>Why I operate my own infrastructure | BAER</title>
	<meta
		name="description"
		content="Why I operate my own infrastructure: control, continuous learning, experimentation, efficiency, simplicity, security and independence."
	/>
	<link rel="canonical" href="https://baer.dmitry-medvedev.eu/how-baer-is-designed/independence/" />
</svelte:head>

<article>
	<h1>Why I operate my own infrastructure</h1>

	<section>
		<h2>naïve default options</h2>

		<p>It is the end of 2026. What options do I have to host my blog?</p>

		<ul class="providers">
			<li>
				<h3>Major cloud infrastructure providers</h3>

				<ul>
					<li>
						<a href={withUtm('https://aws.amazon.com/')} target="_blank" rel="noopener">
							Amazon Web Services (AWS)
						</a>
					</li>
					<li>
						<a href={withUtm('https://azure.microsoft.com/')} target="_blank" rel="noopener">
							Microsoft Azure
						</a>
					</li>
					<li>
						<a href={withUtm('https://cloud.google.com/')} target="_blank" rel="noopener">
							Google Cloud
						</a>
					</li>
					<li>
						<a href={withUtm('https://www.oracle.com/cloud/')} target="_blank" rel="noopener">
							Oracle Cloud Infrastructure
						</a>
					</li>
					<li>
						<a href={withUtm('https://www.ibm.com/cloud')} target="_blank" rel="noopener">
							IBM Cloud
						</a>
					</li>
					<li>
						<a href={withUtm('https://www.alibabacloud.com/')} target="_blank" rel="noopener">
							Alibaba Cloud
						</a>
					</li>
					<li>
						<a href={withUtm('https://www.tencentcloud.com/')} target="_blank" rel="noopener">
							Tencent Cloud
						</a>
					</li>
					<li>
						<a
							href={withUtm('https://www.huaweicloud.com/intl/en-us/')}
							target="_blank"
							rel="noopener"
						>
							Huawei Cloud
						</a>
					</li>
				</ul>
			</li>

			<li>
				<h3>Alternative cloud infrastructure providers</h3>

				<ul>
					<li>
						<a href={withUtm('https://www.digitalocean.com/')} target="_blank" rel="noopener">
							DigitalOcean
						</a>
					</li>
					<li>
						<a href={withUtm('https://www.linode.com/')} target="_blank" rel="noopener">
							Akamai (formerly Linode)
						</a>
					</li>
					<li>
						<a href={withUtm('https://www.vultr.com/')} target="_blank" rel="noopener"> Vultr </a>
					</li>
					<li>
						<a href={withUtm('https://www.hetzner.com/cloud/')} target="_blank" rel="noopener">
							Hetzner Cloud
						</a>
					</li>
					<li>
						<a href={withUtm('https://www.ovhcloud.com/')} target="_blank" rel="noopener">
							OVHcloud
						</a>
					</li>
					<li>
						<a href={withUtm('https://www.scaleway.com/')} target="_blank" rel="noopener">
							Scaleway
						</a>
					</li>
					<li>
						<a href={withUtm('https://cloud.ionos.com/')} target="_blank" rel="noopener">
							IONOS Cloud
						</a>
					</li>
					<li>
						<a href={withUtm('https://upcloud.com/')} target="_blank" rel="noopener"> UpCloud </a>
					</li>
					<li>
						<a href={withUtm('https://www.exoscale.com/')} target="_blank" rel="noopener">
							Exoscale
						</a>
					</li>
					<li>
						<a href={withUtm('https://contabo.com/')} target="_blank" rel="noopener"> Contabo </a>
					</li>
					<li>
						<a href={withUtm('https://www.stackit.de/')} target="_blank" rel="noopener">
							STACKIT
						</a>
					</li>
				</ul>
			</li>

			<li>
				<h3>Managed website and application deployment platforms</h3>

				<ul>
					<li>
						<a href={withUtm('https://vercel.com/')} target="_blank" rel="noopener"> Vercel </a>
					</li>
					<li>
						<a href={withUtm('https://www.netlify.com/')} target="_blank" rel="noopener">
							Netlify
						</a>
					</li>
					<li>
						<a href={withUtm('https://pages.cloudflare.com/')} target="_blank" rel="noopener">
							Cloudflare Pages
						</a>
					</li>
					<li>
						<a href={withUtm('https://pages.github.com/')} target="_blank" rel="noopener">
							GitHub Pages
						</a>
					</li>
					<li>
						<a href={withUtm('https://render.com/')} target="_blank" rel="noopener"> Render </a>
					</li>
					<li>
						<a href={withUtm('https://railway.com/')} target="_blank" rel="noopener"> Railway </a>
					</li>
					<li>
						<a href={withUtm('https://www.heroku.com/')} target="_blank" rel="noopener"> Heroku </a>
					</li>
					<li>
						<a href={withUtm('https://fly.io/')} target="_blank" rel="noopener"> Fly.io </a>
					</li>
				</ul>
			</li>

			<li>
				<h3>Managed website publishing platforms</h3>

				<ul>
					<li>
						<a href={withUtm('https://wordpress.com/')} target="_blank" rel="noopener">
							WordPress.com
						</a>
					</li>
					<li>
						<a href={withUtm('https://www.squarespace.com/')} target="_blank" rel="noopener">
							Squarespace
						</a>
					</li>
					<li>
						<a href={withUtm('https://www.wix.com/')} target="_blank" rel="noopener"> Wix </a>
					</li>
					<li>
						<a href={withUtm('https://webflow.com/')} target="_blank" rel="noopener"> Webflow </a>
					</li>
					<li>
						<a href={withUtm('https://ghost.org/')} target="_blank" rel="noopener"> Ghost </a>
					</li>
					<li>
						<a href={withUtm('https://www.blogger.com/')} target="_blank" rel="noopener">
							Blogger
						</a>
					</li>
				</ul>
			</li>
		</ul>
	</section>

	<section>
		<p>None of these require you to understand anything about HTML, CSS, JavaScript.</p>
		<p>None of these guarantee your web site is lightweight and fast.</p>
	</section>

	<section>
		<h2>Why I choose independence</h2>

		<ul>
			<li>
				<p>
					<strong>Control.</strong>
					I want to have freedom to decide:
				</p>

				<ul>
					<li>which hardware and software I use,</li>
					<li>how individual components communicate,</li>
					<li>where services are executed and</li>
					<li>how the entire system evolves.</li>
				</ul>

				<p>
					Architectural decisions should be driven by engineering considerations, not by the
					limitations of a commercial platform.
				</p>
			</li>

			<li>
				<p>
					<strong>Continuous learning.</strong>
					Managed services conceal every single important engineering aspect.
				</p>

				<p>
					Using a managed service you literally have no way to optimize it for throughput, you have
					absolutely no control over who has access to your data (a wrong employee fired and your
					data is up for sale on the dark net).
				</p>

				<p>
					Operating my own infrastructure helps me understand operating systems, networking,
					storage, security and distributed systems, including the intricate relationships between
					them.
				</p>

				<p>
					Operating my own infrastructure helps me control access to my own data. If my
					infrastructure is compromised there is no one to blame but my incompetency.
				</p>

				<p>
					Operating my own infrastructure helps me tune the system for maximum throughput according
					to what my current hardware allows me to do.
				</p>
			</li>

			<li>
				<p>
					<strong>Experimentation.</strong>
					I want the freedom to question established practices, experiment with alternative architectures
					and discover better ways of solving familiar problems. My infrastructure provides an environment
					in which ideas can be implemented, tested and evaluated under real operating conditions.
				</p>
			</li>

			<li>
				<p>
					<strong>Efficiency.</strong>
					I consider efficient resource utilisation an essential attribute of good engineering. Computational
					power, memory, storage and network bandwidth should be consumed deliberately. I find reducing
					resource requirements considerably more interesting than compensating for inefficiency with
					additional hardware.
				</p>
			</li>

			<li>
				<p>
					<strong>Simplicity.</strong>
					I prefer software that performs a clearly defined task and performs it well. Introducing another
					application, abstraction or infrastructure component must be justified. If a problem can be
					solved using mechanisms already provided by the operating system, I see little reason to introduce
					another software dependency.
				</p>
			</li>

			<li>
				<p>
					<strong>Security.</strong>
					I want to understand how my systems are protected rather than delegate that responsibility to
					a third party. Network segmentation, service isolation, access control and traffic filtering
					are integral parts of the architecture, not features to be purchased from an infrastructure
					provider.
				</p>
			</li>

			<li>
				<p>
					<strong>Independence.</strong>
					I do not want the evolution of my infrastructure to be determined by subscription models, product
					discontinuations, proprietary interfaces or the commercial interests of service providers. I
					accept the operational responsibility that accompanies this independence.
				</p>
			</li>
		</ul>
	</section>

	<p>
		Designing, implementing and operating the infrastructure is itself part of the engineering
		activity. BAER is one practical application of that activity.
	</p>
</article>

<style>
	article {
		grid-area: article;
		display: grid;
		grid-auto-flow: row;
		gap: var(--grid-gap);
	}

	.providers {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 2rem;
		padding: 0;
		list-style: none;
	}
</style>
