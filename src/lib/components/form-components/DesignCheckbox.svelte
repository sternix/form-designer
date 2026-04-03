<script>
	let { props = {} } = $props();
</script>

<div
	class="design-checkbox"
	style="
		color: {props.color ?? '#000000'};
		font-size: {props.fontSize ?? 14}px;
		font-family: {props.fontFamily ?? 'sans-serif'};
	"
>
	<span class="box" class:checked={props.checked}>
		{#if props.checked}✓{/if}
	</span>
	<span class="label">{props.text ?? 'Checkbox'}</span>
</div>

<style>
	.design-checkbox {
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		gap: 6px;
		pointer-events: none;
		box-sizing: border-box;
	}
	.box {
		width: 16px;
		height: 16px;
		border: 1px solid #666;
		background: #fff;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 12px;
		flex-shrink: 0;
		line-height: 1;
	}
	.box.checked {
		background: #fff;
		color: #333;
	}
	.label {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
</style>
