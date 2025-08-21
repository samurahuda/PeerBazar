<script lang="ts">
    import type { Listing } from '$lib/models/listingModel';

    export let item: Listing;
    export let showWishlistButton: boolean = false;
    export let isWishlisted: boolean = false;
    export let onToggleWishlist: (productId: number) => void = () => {};
</script>

<div class="relative border rounded p-4 shadow hover:shadow-lg transition bg-white">
    {#if item.is_sold}
        <div class="absolute bottom-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
            SOLD
        </div>
    {/if}
    {#if showWishlistButton}
        <form 
            on:submit|preventDefault={() => onToggleWishlist(item.id)}
            class="absolute top-2 right-2 z-10"
        >
            <button type="submit" class="text-2xl p-1 rounded-full bg-white bg-opacity-50 hover:bg-opacity-100 transition">
                {#if isWishlisted}
                    <span class="text-red-500">❤️</span>
                {:else}
                    <span class="text-gray-400">🤍</span>
                {/if}
            </button>
        </form>
    {/if}

    <a href={`/marketplace/buyer/listing/${item.id}`} class="block">
        {#if item.image_url}
            <img
                src={item.image_url}
                alt={item.title}
                class="w-full h-40 object-cover rounded mb-3"
            />
        {/if}
        <h3 class="font-semibold text-lg">{item.title}</h3>
        <p class="truncate">{item.description}</p>
        <p class="text-green-600 font-bold">৳ {item.price}</p>
        <p class="italic text-sm text-gray-500">{item.category}</p>
    </a>
</div>
