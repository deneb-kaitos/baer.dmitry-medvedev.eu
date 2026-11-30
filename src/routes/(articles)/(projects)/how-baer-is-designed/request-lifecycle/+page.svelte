<article>
	<h1>Request lifecycle and service isolation</h1>

	<!--
		Editorial notes:
		- Corresponds to questions 15 and 16 of the original discussion.
		- Demonstrate the actual request path from the visitor's
		  browser to the published content.
		- Explain the relevant service and network isolation boundaries.
		- Distinguish shared infrastructure from BAER-specific resources.
		- Do not explain standard networking protocols.
		- Do not reproduce individual service configurations.
	-->

	<h2>Request lifecycle</h2>

	<!--
		Architectural visualisation:

		- Visitor's browser.
		- Public DNS resolution through Hetzner.
		- Incoming IPv4 or IPv6 connection.
		- IPFW traffic filtering.
		- HAProxy TLS termination and request routing.
		- Nginx static content delivery.
		- Published ZFS release snapshot.

		Distinguish DNS resolution from the HTTP request path.

		Verify the actual request path, including network interfaces,
		addresses, firewall rules and service boundaries.
	-->

	<h2>Service isolation</h2>

	<!--
		Architectural visualisation:

		- Physical production host.
		- FreeBSD host environment.
		- FreeBSD jail boundaries.
		- Relevant VLAN and VXLAN boundaries.
		- IPFW filtering boundaries.
		- HAProxy and Nginx service placement.
		- Published content filesystem.

		Distinguish:
		- Shared infrastructure.
		- Shared application services.
		- BAER-specific resources.

		The visualisation must reflect the actual topology.
		Do not introduce hypothetical isolation mechanisms.
	-->

	<!--
		Visualisation implementation:
		- D3.js for graphical geometry.
		- Svelte for SVG rendering.
		- Generate visualisations during prerendering.
		- Consider client-side animation to illustrate
		  the progression of a request.

		Information to collect:
		- Actual IPv4 and IPv6 request paths.
		- Relevant network topology.
		- Service placement and jail boundaries.
		- Relevant VLAN and VXLAN assignments.
		- Relevant IPFW rules.
		- HAProxy request routing configuration.
		- Nginx document root configuration.

		Use configuration excerpts as evidence without
		reproducing complete configurations in the article.

		Related articles:
		- FreeBSD Thin Jails.
		- Network Segmentation with VLANs.
		- Network Virtualisation with VXLANs.
		- IPFW.
		- HAProxy.
		- Nginx.
	-->
</article>
