<script>
	let { props = {} } = $props();
</script>

<div
	class="design-panel"
	style="
		background-color: {props.backgroundColor ?? '#f0f0f0'};
		border-color: {props.borderColor ?? '#cccccc'};
		border-radius: {props.borderRadius ?? 4}px;
		color: {props.color ?? '#333333'};
		font-size: {props.fontSize ?? 13}px;
		font-family: {props.fontFamily ?? 'sans-serif'};
	"
>
	<span class="title">{props.text ?? 'Panel'}</span>
</div>

<style>
	.design-panel {
		width: 100%;
		height: 100%;
		border: 1px solid;
		box-sizing: border-box;
		padding: 4px 8px;
		pointer-events: none;
	}
	.title {
		font-size: inherit;
		opacity: 0.7;
	}
</style>
