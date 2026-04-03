<script>
	let { props = {} } = $props();
</script>

<span
	class="design-label"
	style="
		color: {props.color ?? '#000000'};
		font-size: {props.fontSize ?? 14}px;
		font-family: {props.fontFamily ?? 'sans-serif'};
		font-weight: {props.fontWeight ?? 'normal'};
		text-align: {props.textAlign ?? 'left'};
		background-color: {props.backgroundColor ?? 'transparent'};
	"
>
	{props.text ?? 'Label'}
</span>

<style>
	.design-label {
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		pointer-events: none;
		box-sizing: border-box;
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
	}
</style>
