<script>
	import {
		getSelectedIds,
		selectComponent,
		updateComponentNoUndo,
		updateComponent,
		getFormProps
	} from '$lib/stores/designer.svelte.js';

	import DesignButton from './form-components/DesignButton.svelte';
	import DesignLabel from './form-components/DesignLabel.svelte';
	import DesignTextInput from './form-components/DesignTextInput.svelte';
	import DesignCheckbox from './form-components/DesignCheckbox.svelte';
	import DesignPanel from './form-components/DesignPanel.svelte';
	import DesignImage from './form-components/DesignImage.svelte';
	import DesignComboBox from './form-components/DesignComboBox.svelte';
	import DesignListBox from './form-components/DesignListBox.svelte';
	import DesignRadioButton from './form-components/DesignRadioButton.svelte';
	import DesignProgressBar from './form-components/DesignProgressBar.svelte';

	const componentMap = {
		Button: DesignButton,
		Label: DesignLabel,
		TextInput: DesignTextInput,
		Checkbox: DesignCheckbox,
		Panel: DesignPanel,
		Image: DesignImage,
		ComboBox: DesignComboBox,
		ListBox: DesignListBox,
		RadioButton: DesignRadioButton,
		ProgressBar: DesignProgressBar
	};

	let { comp } = $props();
	let isSelected = $derived(getSelectedIds().includes(comp.id));

	let dragging = $state(false);
	let resizing = $state(false);
	let resizeHandle = $state('');
	let startX = 0;
	let startY = 0;
	let startCompX = 0;
	let startCompY = 0;
	let startCompW = 0;
	let startCompH = 0;

	function snapToGrid(val) {
		const form = getFormProps();
		if (form.snapToGrid && form.gridSize > 0) {
			return Math.round(val / form.gridSize) * form.gridSize;
		}
		return val;
	}

	function onPointerDown(e) {
		if (resizing) return;
		e.stopPropagation();
		e.preventDefault();

		selectComponent(comp.id, e.shiftKey || e.ctrlKey);

		dragging = true;
		startX = e.clientX;
		startY = e.clientY;
		startCompX = comp.x;
		startCompY = comp.y;

		window.addEventListener('pointermove', onDragMove);
		window.addEventListener('pointerup', onDragEnd);
	}

	function onDragMove(e) {
		if (!dragging) return;
		const dx = e.clientX - startX;
		const dy = e.clientY - startY;
		const newX = snapToGrid(Math.max(0, startCompX + dx));
		const newY = snapToGrid(Math.max(0, startCompY + dy));
		updateComponentNoUndo(comp.id, { x: newX, y: newY });
	}

	function onDragEnd() {
		if (dragging) {
			dragging = false;
			if (comp.x !== startCompX || comp.y !== startCompY) {
				updateComponent(comp.id, { x: comp.x, y: comp.y });
			}
			window.removeEventListener('pointermove', onDragMove);
			window.removeEventListener('pointerup', onDragEnd);
		}
	}

	function onResizePointerDown(e, handle) {
		e.stopPropagation();
		e.preventDefault();

		resizing = true;
		resizeHandle = handle;
		startX = e.clientX;
		startY = e.clientY;
		startCompX = comp.x;
		startCompY = comp.y;
		startCompW = comp.width;
		startCompH = comp.height;

		window.addEventListener('pointermove', onResizeMove);
		window.addEventListener('pointerup', onResizeEnd);
	}

	function onResizeMove(e) {
		if (!resizing) return;
		const dx = e.clientX - startX;
		const dy = e.clientY - startY;
		const minW = 20;
		const minH = 16;

		let newX = startCompX;
		let newY = startCompY;
		let newW = startCompW;
		let newH = startCompH;

		if (resizeHandle.includes('r')) {
			newW = Math.max(minW, startCompW + dx);
		}
		if (resizeHandle.includes('b')) {
			newH = Math.max(minH, startCompH + dy);
		}
		if (resizeHandle.includes('l')) {
			const maxDx = startCompW - minW;
			const clampedDx = Math.min(dx, maxDx);
			newX = startCompX + clampedDx;
			newW = startCompW - clampedDx;
		}
		if (resizeHandle.includes('t')) {
			const maxDy = startCompH - minH;
			const clampedDy = Math.min(dy, maxDy);
			newY = startCompY + clampedDy;
			newH = startCompH - clampedDy;
		}

		newX = snapToGrid(Math.max(0, newX));
		newY = snapToGrid(Math.max(0, newY));
		newW = snapToGrid(Math.max(minW, newW));
		newH = snapToGrid(Math.max(minH, newH));

		updateComponentNoUndo(comp.id, { x: newX, y: newY, width: newW, height: newH });
	}

	function onResizeEnd() {
		if (resizing) {
			resizing = false;
			updateComponent(comp.id, {
				x: comp.x,
				y: comp.y,
				width: comp.width,
				height: comp.height
			});
			window.removeEventListener('pointermove', onResizeMove);
			window.removeEventListener('pointerup', onResizeEnd);
		}
	}

	const handles = ['tl', 't', 'tr', 'r', 'br', 'b', 'bl', 'l'];
	const cursorMap = {
		tl: 'nw-resize',
		t: 'n-resize',
		tr: 'ne-resize',
		r: 'e-resize',
		br: 'se-resize',
		b: 's-resize',
		bl: 'sw-resize',
		l: 'w-resize'
	};
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class="component-wrapper"
	class:selected={isSelected}
	style="
		left: {comp.x}px;
		top: {comp.y}px;
		width: {comp.width}px;
		height: {comp.height}px;
		visibility: {comp.visible === false ? 'hidden' : 'visible'};
		opacity: {comp.enabled === false ? 0.5 : 1};
	"
	onpointerdown={onPointerDown}
>
	{#if componentMap[comp.type]}
		{@const Comp = componentMap[comp.type]}
		<Comp props={comp} />
	{/if}

	{#if isSelected}
		{#each handles as handle}
			<!-- svelte-ignore a11y_no_static_element_interactions -->
			<div
				class="resize-handle handle-{handle}"
				style="cursor: {cursorMap[handle]};"
				onpointerdown={(e) => onResizePointerDown(e, handle)}
			></div>
		{/each}
	{/if}
</div>

<style>
	.component-wrapper {
		position: absolute;
		box-sizing: border-box;
		user-select: none;
	}

	.component-wrapper:hover {
		outline: 1px dashed #0078d4;
	}

	.component-wrapper.selected {
		outline: 2px solid #0078d4;
	}

	.resize-handle {
		position: absolute;
		width: 8px;
		height: 8px;
		background: #0078d4;
		border: 1px solid #fff;
		box-sizing: border-box;
		z-index: 10;
	}

	.handle-tl { top: -4px; left: -4px; }
	.handle-t  { top: -4px; left: calc(50% - 4px); }
	.handle-tr { top: -4px; right: -4px; }
	.handle-r  { top: calc(50% - 4px); right: -4px; }
	.handle-br { bottom: -4px; right: -4px; }
	.handle-b  { bottom: -4px; left: calc(50% - 4px); }
	.handle-bl { bottom: -4px; left: -4px; }
	.handle-l  { top: calc(50% - 4px); left: -4px; }
</style>
