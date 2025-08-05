<script lang="ts">
    import { onMount } from 'svelte';
    import { supabase } from '$lib/supabaseClient';

    let items: any[] = [];
    let loading = true;

    // ✅ Load all available products
    onMount(async () => {
        await loadItems();
    });

    async function loadItems() {
        const { data, error } = await supabase
            .from('listings')
            .select('*')
            .eq('is_sold', false) // Show only unsold products
            .order('id', { ascending: false });

        if (!error) {
            items = data || [];
        } else {
            console.error('❌ Error loading items:', error.message);
        }
        loading = false;
    }
</script>

<!-- Buyer Dashboard -->
<div class="p-6">

    <!-- Header: Title + Wishlist Button -->
    <div class="flex justify-between items-center mb-6">
        <h2 class="text-3xl font-bold text-pink-600">🛍 Buyer Dashboard</h2>
        <a href="/wishlist">
            <button class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded shadow">
                ❤️ View Wishlist
            </button>
        </a>
    </div>

    <!-- 🎯 Part-Time Job Opportunity Button -->
    <div class="mb-8">
        <a href="/jobs">
            <button class="bg-pink-600 hover:bg-pink-700 text-white font-semibold px-6 py-3 rounded shadow">
                🎯 Part-Time Job Opportunity
            </button>
        </a>
    </div>

    <!-- 🛒 Available Items Section -->
    <h3 class="text-2xl font-bold mb-4">🛒 Available Products</h3>

    {#if loading}
        <p>Loading items...</p>
    {:else if items.length === 0}
        <p class="text-gray-500 italic">No products available right now.</p>
    {:else}
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {#each items as item}
                <a href={`/product/${item.id}`} class="block relative">
                    <!-- Product Card -->
                    <div class="border rounded p-4 shadow hover:shadow-lg transition bg-white">
                        {#if item.image_url}
                            <img src={item.image_url} alt={item.title} class="w-full h-40 object-cover rounded mb-3" />
                        {/if}
                        <h3 class="font-semibold text-lg">{item.title}</h3>
                        <p class="truncate">{item.description}</p>
                        <p class="text-green-600 font-bold">৳ {item.price}</p>
                        <p class="italic text-sm text-gray-500">{item.category}</p>
                    </div>
                </a>
            {/each}
        </div>
    {/if}
</div>
