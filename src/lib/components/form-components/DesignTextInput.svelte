<script>
	let { props = {} } = $props();
</script>

<div
	class="design-textinput"
	style="
		background-color: {props.backgroundColor ?? '#ffffff'};
		color: {props.color ?? '#000000'};
		font-size: {props.fontSize ?? 14}px;
		font-family: {props.fontFamily ?? 'sans-serif'};
		border-color: {props.borderColor ?? '#999999'};
		border-radius: {props.borderRadius ?? 3}px;
	"
>
	{#if props.text}
		<span class="text">{props.text}</span>
	{:else}
		<span class="placeholder">{props.placeholder ?? 'Enter text...'}</span>
	{/if}
</div>

<style>
	.design-textinput {
		width: 100%;
		height: 100%;
		border: 1px solid;
		box-sizing: border-box;
		padding: 4px 6px;
		display: flex;
		align-items: center;
		pointer-events: none;
		overflow: hidden;
	}
	.placeholder {
		color: #aaa;
	}
	.text {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
</style>
