<script>
	let { children } = $props();
</script>

<svelte:head>
	<title>Form Designer</title>
</svelte:head>

{@render children()}

<style>
	:global(*) {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
	}

	:global(html, body) {
		height: 100%;
		overflow: hidden;
		font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
		font-size: 13px;
		color: #1a1a1a;
		background: #e0e0e0;
	}
</style>
