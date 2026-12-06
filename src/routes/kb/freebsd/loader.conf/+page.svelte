<script>
	import Code from '#lib/components/Code.svelte';

	let { data } = $props();
</script>

<Code html={data.code['loader.conf.txt']} />
