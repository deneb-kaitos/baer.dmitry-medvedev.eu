<script>
	import { getHeaderMenu } from './context.js';

	/** @type {{ children: import('svelte').Snippet }} */
	let { children } = $props();

	const menu = getHeaderMenu();

	$effect(() => {
		const snippet = children;

		menu.set(snippet);

		return () => {
			menu.update((current) => (current === snippet ? undefined : current));
		};
	});
</script>
