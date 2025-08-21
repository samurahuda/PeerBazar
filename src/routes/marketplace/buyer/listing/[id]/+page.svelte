<script lang="ts">
	import { enhance } from '$app/forms';
	import { invalidateAll } from '$app/navigation';
	import Input from '$lib/components/ui/input/Input.svelte';
	import Button from '$lib/components/ui/button/Button.svelte';
	import EmptyState from '$lib/components/marketplace/common/EmptyState.svelte';

	// Data loaded from +page.server.ts
	export let data;

	const handleSubmit = () => {
		return async ({ result }) => {
			if (result.type === 'success') {
				alert(result.data?.message);
				await invalidateAll(); // Refetch data for the page
			} else if (result.type === 'failure') {
				alert(`Error: ${result.data?.message}`);
			}
		};
	};
</script>

{#if !data.product}
	<EmptyState message="Could not load product." icon="❌" />
{:else}
	<div class="relative p-6 border rounded shadow bg-white max-w-lg mx-auto">
		<!-- ❤️ Wishlist Icon Form -->
		<form
			method="POST"
			action={data.isWishlisted ? '?/removeFromWishlist' : '?/addToWishlist'}
			use:enhance
			class="absolute top-4 right-4 z-10"
		>
			<input type="hidden" name="productId" value={data.product.id} />
			<button type="submit" class="text-3xl focus:outline-none" title="Toggle Wishlist">
				{#if data.isWishlisted}❤️{:else}🤍{/if}
			</button>
		</form>

		<!-- Product Info -->
		<h2 class="text-2xl font-bold mb-3">{data.product.title}</h2>
		<p class="mb-3">{data.product.description}</p>
		<p class="text-green-600 font-bold mb-2">৳ {data.product.price}</p>
		<p class="italic text-gray-500 mb-4">{data.product.category}</p>

		<!-- Purchase Form -->
		<form method="POST" action="?/purchaseProduct" use:enhance={handleSubmit}>
			<input type="hidden" name="productId" value={data.product.id} />
			<input type="hidden" name="productTitle" value={data.product.title} />
			<input type="hidden" name="sellerId" value={data.product.seller_id} />

			<label class="block mb-2 font-semibold">📞 Enter Your Phone Number:</label>
			<Input
				name="buyerPhone"
				placeholder="Your Phone Number"
				required
			/>

			<Button
				type="submit"
				variant="primary"
				class="w-full mt-3"
				disabled={data.product.is_sold}
			>
				{#if data.product.is_sold}Sold Out{:else}Buy Now{/if}
			</Button>
		</form>
	</div>
{/if}