<script>
	let { props = {} } = $props();
	let percent = $derived(
		Math.min(100, Math.max(0, ((props.value ?? 50) - (props.min ?? 0)) / ((props.max ?? 100) - (props.min ?? 0)) * 100))
	);
</script>

<div
	class="design-progress"
	style="
		background-color: {props.backgroundColor ?? '#e0e0e0'};
		border-radius: {props.borderRadius ?? 4}px;
	"
>
	<div
		class="bar"
		style="
			width: {percent}%;
			background-color: {props.barColor ?? '#4caf50'};
			border-radius: {props.borderRadius ?? 4}px;
		"
	></div>
</div>

<style>
	.design-progress {
		width: 100%;
		height: 100%;
		box-sizing: border-box;
		overflow: hidden;
		pointer-events: none;
		position: relative;
	}
	.bar {
		height: 100%;
		transition: width 0.1s;
	}
</style>
