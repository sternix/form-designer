<script>
	let { props = {} } = $props();
</script>

<div
	class="design-image"
	style="
		border-color: {props.borderColor ?? '#cccccc'};
		border-radius: {props.borderRadius ?? 0}px;
	"
>
	{#if props.src}
		<img
			src={props.src}
			alt={props.alt ?? 'Image'}
			style="object-fit: {props.objectFit ?? 'contain'};"
		/>
	{:else}
		<div class="placeholder">
			<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="1.5">
				<rect x="3" y="3" width="18" height="18" rx="2" />
				<circle cx="8.5" cy="8.5" r="1.5" />
				<path d="M21 15l-5-5L5 21" />
			</svg>
			<span>{props.alt ?? 'Image'}</span>
		</div>
	{/if}
</div>

<style>
	.design-image {
		width: 100%;
		height: 100%;
		border: 1px dashed;
		box-sizing: border-box;
		overflow: hidden;
		display: flex;
		align-items: center;
		justify-content: center;
		pointer-events: none;
		background: #fafafa;
	}
	img {
		width: 100%;
		height: 100%;
	}
	.placeholder {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 4px;
		color: #999;
		font-size: 12px;
	}
</style>
