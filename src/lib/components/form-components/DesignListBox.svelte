<script>
	let { props = {} } = $props();
	let items = $derived((props.items ?? '').split('\n').filter(Boolean));
</script>

<div
	class="design-listbox"
	style="
		background-color: {props.backgroundColor ?? '#ffffff'};
		color: {props.color ?? '#000000'};
		font-size: {props.fontSize ?? 14}px;
		font-family: {props.fontFamily ?? 'sans-serif'};
		border-color: {props.borderColor ?? '#999999'};
	"
>
	{#each items as item, i}
		<div class="item" class:selected={i === (props.selectedIndex ?? -1)}>
			{item}
		</div>
	{/each}
</div>

<style>
	.design-listbox {
		width: 100%;
		height: 100%;
		border: 1px solid;
		box-sizing: border-box;
		overflow: hidden;
		pointer-events: none;
	}
	.item {
		padding: 2px 6px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.item.selected {
		background-color: #0078d4;
		color: #fff;
	}
</style>
