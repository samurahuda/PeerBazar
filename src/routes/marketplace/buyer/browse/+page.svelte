<script lang="ts">
	import { enhance } from '$app/forms';
	import { invalidateAll } from '$app/navigation';

	import ListingCard from '$lib/components/marketplace/listings/ListingCard.svelte';
	import SearchFilter from '$lib/components/marketplace/common/SearchFilter.svelte';
	import EmptyState from '$lib/components/marketplace/common/EmptyState.svelte';

	// Data loaded from +page.server.ts
	export let data;

    // Reactive statement to create a set for quick lookups
    $: wishlistedItemIds = new Set(data.wishlistedItemIds);

    async function handleSearch(term: string) {
        const url = new URL(window.location.href);
        url.searchParams.set('search', term);
        window.location.href = url.toString();
    }

    async function handleToggleWishlist(productId: number) {
        const form = document.createElement('form');
        form.method = 'POST';
        form.action = wishlistedItemIds.has(productId) ? '?/removeFromWishlist' : '?/addToWishlist';

        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = 'productId';
        input.value = productId.toString();
        form.appendChild(input);

        document.body.appendChild(form);
        await enhance({ form, submitter: null })();
        document.body.removeChild(form);
        await invalidateAll();
    }

    let selectedCategory: string = data.selectedCategory || '';
    let minPrice: number | undefined = data.minPrice || undefined;
    let maxPrice: number | undefined = data.maxPrice || undefined;

    async function handleFilter() {
        const url = new URL(window.location.href);
        if (selectedCategory) {
            url.searchParams.set('category', selectedCategory);
        } else {
            url.searchParams.delete('category');
        }
        if (minPrice !== undefined) {
            url.searchParams.set('minPrice', minPrice.toString());
        } else {
            url.searchParams.delete('minPrice');
        }
        if (maxPrice !== undefined) {
            url.searchParams.set('maxPrice', maxPrice.toString());
        } else {
            url.searchParams.delete('maxPrice');
        }
        window.location.href = url.toString();
    }

</script>

<!-- Buyer Dashboard -->
<div class="p-6">
	<!-- Header: Title + Wishlist Button -->
	<div class="flex justify-between items-center mb-6">
		<h2 class="text-3xl font-bold text-pink-600">🛍 Buyer Dashboard</h2>
		<a href="/marketplace/buyer/wishlist">
			<button class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded shadow">
				❤️ View Wishlist
			</button>
		</a>
	</div>

    <!-- Search Bar -->
    <SearchFilter searchTerm={data.searchTerm} onSearch={handleSearch} />

    <!-- Filters -->
    <div class="mb-8 p-4 border rounded-lg shadow-sm bg-gray-50">
        <h3 class="text-xl font-semibold mb-4">Filter Listings</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
                <label for="category" class="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select id="category" bind:value={selectedCategory} class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md">
                    <option value="">All Categories</option>
                    {#each data.categories as category}
                        <option value={category}>{category}</option>
                    {/each}
                </select>
            </div>
            <div>
                <label for="minPrice" class="block text-sm font-medium text-gray-700 mb-1">Min Price</label>
                <input type="number" id="minPrice" bind:value={minPrice} class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="e.g., 10">
            </div>
            <div>
                <label for="maxPrice" class="block text-sm font-medium text-gray-700 mb-1">Max Price</label>
                <input type="number" id="maxPrice" bind:value={maxPrice} class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="e.g., 100">
            </div>
        </div>
        <button on:click={handleFilter} class="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded shadow">
            Apply Filters
        </button>
    </div>

	<!-- 🎯 Part-Time Job Opportunity Button -->
	<div class="mb-8">
		<a href="/marketplace/buyer/volunteer-jobs">
			<button
				class="bg-pink-600 hover:bg-pink-700 text-white font-semibold px-6 py-3 rounded shadow"
			>
				🎯 Part-Time Job Opportunity
			</button>
		</a>
	</div>

	<!-- 🎉 View Giveaways Button -->
	<div class="mb-8">
		<a href="/giveaways">
			<button
				class="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded shadow"
			>
				🎉 View Giveaways
			</button>
		</a>
	</div>

	<!-- 🛒 Available Items Section -->
	<h3 class="text-2xl font-bold mb-4">🛒 Available Products</h3>

    {#if !data.listings}
        <EmptyState message="Could not load products." icon="❌" />
    {:else if data.listings.length === 0}
        <EmptyState message="No products available right now." icon="📦" />
    {:else}
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {#each data.listings as item}
                <ListingCard 
                    item={item} 
                    showWishlistButton={true} 
                    isWishlisted={wishlistedItemIds.has(item.id)} 
                    onToggleWishlist={handleToggleWishlist}
                />
            {/each}
        </div>
    {/if}
</div>