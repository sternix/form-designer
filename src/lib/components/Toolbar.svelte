<script>
	import {
		deleteSelected,
		getSelectedIds,
		exportToJSON,
		importFromJSON,
		clearForm,
		undo,
		redo,
		getUndoRedoState,
		copySelected,
		paste,
		bringToFront,
		sendToBack
	} from '$lib/stores/designer.svelte.js';

	let hasSelection = $derived(getSelectedIds().length > 0);
	let undoRedoState = $derived(getUndoRedoState());

	let fileInput;
	let showJsonModal = $state(false);
	let jsonText = $state('');

	function onExport() {
		jsonText = exportToJSON();
		showJsonModal = true;
	}

	function onDownload() {
		const blob = new Blob([exportToJSON()], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'form-design.json';
		a.click();
		URL.revokeObjectURL(url);
	}

	function onImportFile() {
		fileInput.click();
	}

	function onFileSelected(e) {
		const file = e.target.files[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onload = () => {
			const success = importFromJSON(reader.result);
			if (!success) alert('Invalid JSON file!');
		};
		reader.readAsText(file);
		e.target.value = '';
	}

	function onImportText() {
		if (jsonText.trim()) {
			const success = importFromJSON(jsonText);
			if (!success) alert('Invalid JSON!');
			else showJsonModal = false;
		}
	}

	function onClear() {
		if (confirm('Clear all components?')) {
			clearForm();
		}
	}

	function onKeyDown(e) {
		if (showJsonModal) return;
		if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;

		if (e.key === 'Delete' || e.key === 'Backspace') {
			e.preventDefault();
			deleteSelected();
		}
		if (e.ctrlKey && e.key === 'z') {
			e.preventDefault();
			undo();
		}
		if (e.ctrlKey && e.key === 'y') {
			e.preventDefault();
			redo();
		}
		if (e.ctrlKey && e.key === 'c') {
			e.preventDefault();
			copySelected();
		}
		if (e.ctrlKey && e.key === 'v') {
			e.preventDefault();
			paste();
		}
	}
</script>

<svelte:window onkeydown={onKeyDown} />

<input
	type="file"
	accept=".json"
	bind:this={fileInput}
	onchange={onFileSelected}
	style="display: none;"
/>

<div class="toolbar">
	<div class="toolbar-group">
		<button class="tb-btn" onclick={undo} disabled={!undoRedoState.canUndo} title="Undo (Ctrl+Z)">
			&#8630; Undo
		</button>
		<button class="tb-btn" onclick={redo} disabled={!undoRedoState.canRedo} title="Redo (Ctrl+Y)">
			&#8631; Redo
		</button>
	</div>

	<div class="toolbar-sep"></div>

	<div class="toolbar-group">
		<button class="tb-btn" onclick={copySelected} disabled={!hasSelection} title="Copy (Ctrl+C)">
			Copy
		</button>
		<button class="tb-btn" onclick={paste} title="Paste (Ctrl+V)">
			Paste
		</button>
		<button class="tb-btn" onclick={deleteSelected} disabled={!hasSelection} title="Delete">
			Delete
		</button>
	</div>

	<div class="toolbar-sep"></div>

	<div class="toolbar-group">
		<button class="tb-btn" onclick={bringToFront} disabled={!hasSelection}>
			Bring Front
		</button>
		<button class="tb-btn" onclick={sendToBack} disabled={!hasSelection}>
			Send Back
		</button>
	</div>

	<div class="toolbar-sep"></div>

	<div class="toolbar-group">
		<button class="tb-btn" onclick={onExport} title="View/Edit JSON">
			JSON
		</button>
		<button class="tb-btn" onclick={onDownload} title="Download JSON file">
			Save
		</button>
		<button class="tb-btn" onclick={onImportFile} title="Load JSON file">
			Load
		</button>
		<button class="tb-btn danger" onclick={onClear} title="Clear all">
			Clear
		</button>
	</div>

	<div class="toolbar-title">Form Designer</div>
</div>

{#if showJsonModal}
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<div class="modal-overlay" onclick={() => (showJsonModal = false)}>
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<div class="modal" onclick={(e) => e.stopPropagation()}>
			<div class="modal-header">
				<span>JSON Export / Import</span>
				<button class="modal-close" onclick={() => (showJsonModal = false)}>&times;</button>
			</div>
			<textarea
				class="json-textarea"
				bind:value={jsonText}
				spellcheck="false"
			></textarea>
			<div class="modal-actions">
				<button class="tb-btn" onclick={onImportText}>Import from text</button>
				<button class="tb-btn" onclick={() => { navigator.clipboard.writeText(jsonText); }}>
					Copy to clipboard
				</button>
				<button class="tb-btn" onclick={() => (showJsonModal = false)}>Close</button>
			</div>
		</div>
	</div>
{/if}

<style>
	.toolbar {
		display: flex;
		align-items: center;
		gap: 4px;
		padding: 4px 8px;
		background: #e8e8e8;
		border-bottom: 1px solid #ccc;
		flex-wrap: wrap;
	}

	.toolbar-group {
		display: flex;
		gap: 2px;
	}

	.toolbar-sep {
		width: 1px;
		height: 24px;
		background: #ccc;
		margin: 0 4px;
	}

	.tb-btn {
		padding: 4px 10px;
		border: 1px solid #bbb;
		background: #f5f5f5;
		cursor: pointer;
		font-size: 11px;
		font-family: inherit;
		border-radius: 3px;
		white-space: nowrap;
		color: #333;
	}

	.tb-btn:hover:not(:disabled) {
		background: #dde8f0;
		border-color: #88b0d0;
	}

	.tb-btn:disabled {
		opacity: 0.4;
		cursor: default;
	}

	.tb-btn.danger:hover:not(:disabled) {
		background: #f0dddd;
		border-color: #d08888;
		color: #a00;
	}

	.toolbar-title {
		margin-left: auto;
		font-weight: 600;
		font-size: 13px;
		color: #555;
		padding-right: 8px;
	}

	.modal-overlay {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: rgba(0, 0, 0, 0.4);
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 9999;
	}

	.modal {
		background: #fff;
		border-radius: 6px;
		width: 600px;
		max-width: 90vw;
		max-height: 80vh;
		display: flex;
		flex-direction: column;
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
	}

	.modal-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 10px 16px;
		border-bottom: 1px solid #ddd;
		font-weight: 600;
		font-size: 14px;
	}

	.modal-close {
		background: none;
		border: none;
		font-size: 20px;
		cursor: pointer;
		color: #666;
		padding: 0 4px;
	}

	.json-textarea {
		flex: 1;
		min-height: 300px;
		margin: 12px 16px;
		padding: 10px;
		font-family: monospace;
		font-size: 12px;
		border: 1px solid #ccc;
		border-radius: 4px;
		resize: vertical;
		outline: none;
	}

	.json-textarea:focus {
		border-color: #0078d4;
	}

	.modal-actions {
		display: flex;
		gap: 8px;
		padding: 10px 16px;
		border-top: 1px solid #ddd;
		justify-content: flex-end;
	}
</style>
