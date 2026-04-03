<script>
	import { getComponentDefaults } from '$lib/stores/designer.svelte.js';

	let { activeTool = $bindable(null) } = $props();

	const componentTypes = Object.keys(getComponentDefaults());

	const icons = {
		Button: '[ B ]',
		Label: 'Aa',
		TextInput: '[___]',
		Checkbox: '[v]',
		Panel: '[  ]',
		Image: '[img]',
		ComboBox: '[v|]',
		ListBox: '[=]',
		RadioButton: '(o)',
		ProgressBar: '[>>]'
	};

	function onSelect(type) {
		activeTool = activeTool === type ? null : type;
	}
</script>

<div class="palette">
	<div class="palette-header">Components</div>
	<div class="palette-list">
		<button
			class="palette-item"
			class:active={activeTool === null}
			onclick={() => (activeTool = null)}
		>
			<span class="icon">&#9654;</span>
			<span class="label">Pointer</span>
		</button>
		{#each componentTypes as type}
			<button
				class="palette-item"
				class:active={activeTool === type}
				onclick={() => onSelect(type)}
			>
				<span class="icon-text">{icons[type]}</span>
				<span class="label">{type}</span>
			</button>
		{/each}
	</div>
</div>

<style>
	.palette {
		width: 180px;
		min-width: 180px;
		background: #f0f0f0;
		border-right: 1px solid #ccc;
		display: flex;
		flex-direction: column;
		overflow: hidden;
	}

	.palette-header {
		padding: 8px 10px;
		background: #e0e0e0;
		border-bottom: 1px solid #ccc;
		font-weight: 600;
		font-size: 12px;
	}

	.palette-list {
		flex: 1;
		overflow-y: auto;
		padding: 4px;
	}

	.palette-item {
		display: flex;
		align-items: center;
		gap: 8px;
		width: 100%;
		padding: 6px 8px;
		border: 1px solid transparent;
		background: none;
		cursor: pointer;
		font-size: 12px;
		font-family: inherit;
		text-align: left;
		border-radius: 3px;
		color: #333;
	}

	.palette-item:hover {
		background: #e0e8f0;
		border-color: #b0c4de;
	}

	.palette-item.active {
		background: #cce0ff;
		border-color: #0078d4;
		color: #003c6e;
	}

	.icon {
		font-size: 10px;
		width: 36px;
		text-align: center;
		flex-shrink: 0;
	}

	.icon-text {
		font-family: monospace;
		font-size: 11px;
		width: 36px;
		text-align: center;
		flex-shrink: 0;
		color: #666;
	}

	.palette-item.active .icon-text {
		color: #003c6e;
	}

	.label {
		white-space: nowrap;
	}
</style>
