<script>
	let { props = {} } = $props();
	let items = $derived((props.items ?? '').split('\n').filter(Boolean));
	let selectedText = $derived(items[props.selectedIndex ?? 0] ?? items[0] ?? '');
</script>

<div
	class="design-combobox"
	style="
		background-color: {props.backgroundColor ?? '#ffffff'};
		color: {props.color ?? '#000000'};
		font-size: {props.fontSize ?? 14}px;
		font-family: {props.fontFamily ?? 'sans-serif'};
		border-color: {props.borderColor ?? '#999999'};
	"
>
	<span class="text">{selectedText}</span>
	<span class="arrow">▼</span>
</div>

<style>
	.design-combobox {
		width: 100%;
		height: 100%;
		border: 1px solid;
		box-sizing: border-box;
		padding: 4px 6px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		pointer-events: none;
	}
	.text {
		flex: 1;
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
	}
	.arrow {
		font-size: 10px;
		margin-left: 4px;
		color: #666;
	}
</style>
