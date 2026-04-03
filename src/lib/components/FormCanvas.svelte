<script>
	import {
		getComponents,
		getFormProps,
		clearSelection,
		addComponent
	} from '$lib/stores/designer.svelte.js';
	import ComponentWrapper from './ComponentWrapper.svelte';

	let { activeTool = $bindable(null) } = $props();

	let selectionRect = $state(null);
	let selStartX = 0;
	let selStartY = 0;
	let canvasEl;

	function getCanvasPos(e) {
		const rect = canvasEl.getBoundingClientRect();
		return {
			x: e.clientX - rect.left + canvasEl.scrollLeft,
			y: e.clientY - rect.top + canvasEl.scrollTop
		};
	}

	function onCanvasPointerDown(e) {
		if (e.target !== e.currentTarget && !e.target.classList.contains('canvas-surface')) return;

		const pos = getCanvasPos(e);

		if (activeTool) {
			addComponent(activeTool, Math.round(pos.x), Math.round(pos.y));
			activeTool = null;
			return;
		}

		clearSelection();

		selStartX = pos.x;
		selStartY = pos.y;
		selectionRect = { x: pos.x, y: pos.y, width: 0, height: 0 };

		window.addEventListener('pointermove', onSelectionMove);
		window.addEventListener('pointerup', onSelectionEnd);
	}

	function onSelectionMove(e) {
		if (!selectionRect) return;
		const pos = getCanvasPos(e);
		selectionRect = {
			x: Math.min(selStartX, pos.x),
			y: Math.min(selStartY, pos.y),
			width: Math.abs(pos.x - selStartX),
			height: Math.abs(pos.y - selStartY)
		};
	}

	function onSelectionEnd() {
		selectionRect = null;
		window.removeEventListener('pointermove', onSelectionMove);
		window.removeEventListener('pointerup', onSelectionEnd);
	}

	let formProps = $derived(getFormProps());
	let components = $derived(getComponents());
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class="canvas-container"
	class:crosshair={activeTool !== null}
>
	<div
		class="canvas-surface"
		bind:this={canvasEl}
		style="
			width: {formProps.width}px;
			height: {formProps.height}px;
			background-color: {formProps.backgroundColor};
			background-image: {formProps.showGrid
				? `radial-gradient(circle, #ccc 1px, transparent 1px)`
				: 'none'};
			background-size: {formProps.gridSize}px {formProps.gridSize}px;
		"
		onpointerdown={onCanvasPointerDown}
	>
		{#each components as comp (comp.id)}
			<ComponentWrapper {comp} />
		{/each}

		{#if selectionRect && selectionRect.width > 2}
			<div
				class="selection-rect"
				style="
					left: {selectionRect.x}px;
					top: {selectionRect.y}px;
					width: {selectionRect.width}px;
					height: {selectionRect.height}px;
				"
			></div>
		{/if}
	</div>
</div>

<style>
	.canvas-container {
		flex: 1;
		overflow: auto;
		background: #808080;
		display: flex;
		justify-content: center;
		padding: 20px;
		min-height: 0;
	}

	.canvas-container.crosshair {
		cursor: crosshair;
	}

	.canvas-surface {
		position: relative;
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
		flex-shrink: 0;
		align-self: flex-start;
	}

	.selection-rect {
		position: absolute;
		border: 1px dashed #0078d4;
		background: rgba(0, 120, 212, 0.08);
		pointer-events: none;
		z-index: 1000;
	}
</style>
