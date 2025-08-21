<script lang="ts">
    import WishlistItemCard from '$lib/components/marketplace/wishlist/WishlistItemCard.svelte';
    import EmptyState from '$lib/components/marketplace/common/EmptyState.svelte';

    // Data loaded from +page.server.ts
    export let data;
</script>

<div class="p-6">
    <h2 class="text-3xl font-bold mb-6 text-pink-600">❤️ Your Wishlist</h2>

    {#if !data.wishlistItems}
        <EmptyState message="Could not load wishlist." icon="❌" />
    {:else if data.wishlistItems.length === 0}
        <EmptyState message="No items in wishlist yet." icon="❤️" />
    {:else}
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {#each data.wishlistItems as item}
                {#if item}
                    <WishlistItemCard item={item} />
                {/if}
            {/each}
        </div>
    {/if}
</div>