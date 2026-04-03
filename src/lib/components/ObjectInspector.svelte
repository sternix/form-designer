<script>
	import {
		getSelectedComponents,
		getSelectedIds,
		updateComponent,
		getPropertyTypes,
		getFormProps,
		updateFormProps
	} from '$lib/stores/designer.svelte.js';

	let selectedIds = $derived(getSelectedIds());
	let selectedComps = $derived(getSelectedComponents());
	let comp = $derived(selectedComps.length === 1 ? selectedComps[0] : null);
	let formProps = $derived(getFormProps());
	let propTypes = getPropertyTypes();

	let showFormProps = $derived(selectedIds.length === 0);

	function onPropChange(key, value, type) {
		if (!comp) return;
		let parsed = value;
		if (type === 'number') parsed = Number(value) || 0;
		if (type === 'boolean') parsed = Boolean(value);
		updateComponent(comp.id, { [key]: parsed });
	}

	function onFormPropChange(key, value) {
		let parsed = value;
		if (typeof formProps[key] === 'number') parsed = Number(value) || 0;
		if (typeof formProps[key] === 'boolean') parsed = Boolean(value);
		updateFormProps({ [key]: parsed });
	}

	function getPropType(key) {
		return propTypes[key] || 'string';
	}

	function getEditableProps(component) {
		if (!component) return [];
		const skip = ['id', 'type'];
		return Object.keys(component).filter((k) => !skip.includes(k));
	}

	function getFormEditableProps() {
		return Object.keys(formProps);
	}
</script>

<div class="inspector">
	<div class="inspector-header">
		{#if comp}
			Object Inspector - {comp.name}
		{:else if selectedIds.length > 1}
			{selectedIds.length} components selected
		{:else}
			Form Properties
		{/if}
	</div>

	<div class="inspector-body">
		{#if comp}
			<div class="section-title">Properties</div>
			{#each getEditableProps(comp) as key}
				{@const rawType = getPropType(key)}
				{@const baseType = rawType.startsWith('select:') ? 'select' : rawType}
				<div class="prop-row">
					<!-- svelte-ignore a11y_label_has_associated_control -->
					<label class="prop-label" title={key}>{key}</label>
					<div class="prop-value">
						{#if baseType === 'boolean'}
							<input
								type="checkbox"
								checked={comp[key]}
								onchange={(e) => onPropChange(key, e.target.checked, 'boolean')}
							/>
						{:else if baseType === 'number'}
							<input
								type="number"
								value={comp[key]}
								onchange={(e) => onPropChange(key, e.target.value, 'number')}
							/>
						{:else if baseType === 'color'}
							<div class="color-field">
								<input
									type="color"
									value={comp[key]}
									oninput={(e) => onPropChange(key, e.target.value, 'string')}
								/>
								<span class="color-text">{comp[key]}</span>
							</div>
						{:else if baseType === 'select'}
							{@const options = rawType.replace('select:', '').split(',')}
							<select
								value={comp[key]}
								onchange={(e) => onPropChange(key, e.target.value, 'string')}
							>
								{#each options as opt}
									<option value={opt}>{opt}</option>
								{/each}
							</select>
						{:else if baseType === 'multiline'}
							<textarea
								value={comp[key]}
								oninput={(e) => onPropChange(key, e.target.value, 'string')}
								rows="3"
							></textarea>
						{:else}
							<input
								type="text"
								value={comp[key]}
								oninput={(e) => onPropChange(key, e.target.value, 'string')}
							/>
						{/if}
					</div>
				</div>
			{/each}
		{:else if showFormProps}
			<div class="section-title">Form</div>
			{#each getFormEditableProps() as key}
				<div class="prop-row">
					<!-- svelte-ignore a11y_label_has_associated_control -->
					<label class="prop-label" title={key}>{key}</label>
					<div class="prop-value">
						{#if typeof formProps[key] === 'boolean'}
							<input
								type="checkbox"
								checked={formProps[key]}
								onchange={(e) => onFormPropChange(key, e.target.checked)}
							/>
						{:else if typeof formProps[key] === 'number'}
							<input
								type="number"
								value={formProps[key]}
								onchange={(e) => onFormPropChange(key, e.target.value)}
							/>
						{:else}
							<input
								type="text"
								value={formProps[key]}
								oninput={(e) => onFormPropChange(key, e.target.value)}
							/>
						{/if}
					</div>
				</div>
			{/each}
		{:else}
			<div class="multi-info">
				Select a single component to edit its properties.
			</div>
		{/if}
	</div>
</div>

<style>
	.inspector {
		width: 280px;
		min-width: 280px;
		background: #f0f0f0;
		border-left: 1px solid #ccc;
		display: flex;
		flex-direction: column;
		overflow: hidden;
	}

	.inspector-header {
		padding: 8px 10px;
		background: #e0e0e0;
		border-bottom: 1px solid #ccc;
		font-weight: 600;
		font-size: 12px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.inspector-body {
		flex: 1;
		overflow-y: auto;
		font-size: 12px;
	}

	.section-title {
		padding: 6px 10px;
		background: #d8d8d8;
		font-weight: 600;
		border-bottom: 1px solid #ccc;
		font-size: 11px;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		color: #555;
	}

	.prop-row {
		display: flex;
		border-bottom: 1px solid #e0e0e0;
		min-height: 26px;
	}

	.prop-row:nth-child(even) {
		background: #f6f6f6;
	}

	.prop-label {
		width: 100px;
		min-width: 100px;
		padding: 4px 8px;
		display: flex;
		align-items: center;
		border-right: 1px solid #e0e0e0;
		font-size: 11px;
		color: #333;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.prop-value {
		flex: 1;
		padding: 2px 4px;
		display: flex;
		align-items: center;
		min-width: 0;
	}

	.prop-value input[type='text'],
	.prop-value input[type='number'],
	.prop-value select,
	.prop-value textarea {
		width: 100%;
		border: 1px solid transparent;
		background: transparent;
		padding: 2px 4px;
		font-size: 11px;
		font-family: inherit;
		outline: none;
		box-sizing: border-box;
	}

	.prop-value input[type='text']:focus,
	.prop-value input[type='number']:focus,
	.prop-value select:focus,
	.prop-value textarea:focus {
		border-color: #0078d4;
		background: #fff;
	}

	.prop-value textarea {
		resize: vertical;
	}

	.prop-value input[type='checkbox'] {
		margin: 0;
		cursor: pointer;
	}

	.prop-value input[type='color'] {
		width: 24px;
		height: 20px;
		padding: 0;
		border: 1px solid #ccc;
		cursor: pointer;
		flex-shrink: 0;
	}

	.color-field {
		display: flex;
		align-items: center;
		gap: 6px;
		width: 100%;
	}

	.color-text {
		font-size: 11px;
		color: #555;
	}

	.multi-info {
		padding: 16px 10px;
		color: #888;
		font-style: italic;
		text-align: center;
	}
</style>
