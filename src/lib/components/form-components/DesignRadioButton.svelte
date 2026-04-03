<script>
	let { props = {} } = $props();
</script>

<div
	class="design-radio"
	style="
		color: {props.color ?? '#000000'};
		font-size: {props.fontSize ?? 14}px;
		font-family: {props.fontFamily ?? 'sans-serif'};
	"
>
	<span class="circle" class:checked={props.checked}>
		{#if props.checked}<span class="dot"></span>{/if}
	</span>
	<span class="label">{props.text ?? 'RadioButton'}</span>
</div>

<style>
	.design-radio {
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		gap: 6px;
		pointer-events: none;
		box-sizing: border-box;
	}
	.circle {
		width: 16px;
		height: 16px;
		border: 1px solid #666;
		border-radius: 50%;
		background: #fff;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}
	.dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: #333;
	}
	.label {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
</style>
