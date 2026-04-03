<script>
	let { props = {} } = $props();
</script>

<button
	class="design-button"
	style="
		background-color: {props.backgroundColor ?? '#e0e0e0'};
		color: {props.color ?? '#000000'};
		font-size: {props.fontSize ?? 14}px;
		font-family: {props.fontFamily ?? 'sans-serif'};
		border-radius: {props.borderRadius ?? 4}px;
		cursor: {props.cursor ?? 'pointer'};
	"
	disabled={!props.enabled}
>
	{props.text ?? 'Button'}
</button>

<style>
	.design-button {
		width: 100%;
		height: 100%;
		border: 1px solid #999;
		pointer-events: none;
		box-sizing: border-box;
		padding: 2px 8px;
		outline: none;
	}
</style>
