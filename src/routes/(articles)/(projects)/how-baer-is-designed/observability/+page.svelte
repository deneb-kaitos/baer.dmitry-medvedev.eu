<article>
	<h1>Observability</h1>

	<!--
		Editorial notes:
		- Corresponds to question 19 of the original discussion.
		- Demonstrate the observability of BAER using selected
		  metrics from the existing monitoring infrastructure.
		- Present actual recorded measurements.
		- Do not provide a comprehensive description of
		  the monitoring infrastructure.
		- Do not use Grafana screenshots.
		- Do not introduce runtime dependencies on monitoring services.
	-->

	<p>
		Selected metrics from the existing monitoring infrastructure are presented directly within this
		article.
	</p>

	<h2>Collected metrics</h2>

	<!--
		Information to collect:
		- Identify relevant metrics already collected
		  by the existing monitoring infrastructure.
		- Select representative measurement periods.
		- Export recorded measurements to separate JSON files.

		The selection of metrics and measurement periods
		must be established separately.
	-->

	<h2>Visualisations</h2>

	<!--
		Implementation:
		- Actual recorded measurements stored in separate JSON files.
		- D3.js for data processing and graphical geometry.
		- Svelte for SVG rendering.
		- Complete visualisations generated during prerendering.
		- Client-side animation that progressively reveals recorded data.
		- No runtime dependency on monitoring services.

		Each visualisation must identify:
		- The metric being presented.
		- The corresponding unit of measurement.
		- The measurement period.

		The visualisations must remain part of the statically
		generated article.

		Do not embed Grafana dashboards.
		Do not retrieve monitoring data at runtime.
		Do not use synthetic or hypothetical measurements.
	-->

	<!--
		Related article:
		- Infrastructure Observability.

		The architecture, configuration and operation of
		the monitoring infrastructure belong in the related article.
	-->
</article>
