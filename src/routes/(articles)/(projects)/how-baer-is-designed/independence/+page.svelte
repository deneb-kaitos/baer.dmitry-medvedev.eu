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
</style>
