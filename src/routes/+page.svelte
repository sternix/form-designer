<script>
	import Toolbar from '$lib/components/Toolbar.svelte';
	import ToolPalette from '$lib/components/ToolPalette.svelte';
	import FormCanvas from '$lib/components/FormCanvas.svelte';
	import ObjectInspector from '$lib/components/ObjectInspector.svelte';

	let activeTool = $state(null);
</script>

<div class="app">
	<Toolbar />
	<div class="main">
		<ToolPalette bind:activeTool />
		<FormCanvas bind:activeTool />
		<ObjectInspector />
	</div>
</div>

<style>
	.app {
		display: flex;
		flex-direction: column;
		height: 100vh;
		overflow: hidden;
	}

	.main {
		display: flex;
		flex: 1;
		min-height: 0;
		overflow: hidden;
	}
</style>
