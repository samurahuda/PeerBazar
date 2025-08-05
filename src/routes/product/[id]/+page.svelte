<script lang="ts">
    import { supabase } from '$lib/supabaseClient';
    import { onMount } from 'svelte';
    import { page } from '$app/stores';

    let product: any = {};
    let buyerPhone = '';
    let loading = true;
    let isWishlisted = false;

    const buyerId = 'demo-buyer-123'; // Replace later with authenticated user ID
    const productId = Number($page.params.id);

    // ✅ Load product and check wishlist status
    onMount(async () => {
        await loadProduct();
        await checkIfWishlisted();
    });

    async function loadProduct() {
        const { data, error } = await supabase
            .from('listings')
            .select('*')
            .eq('id', productId)
            .single();

        if (!error && data) product = data;
        loading = false;
    }

    async function checkIfWishlisted() {
        const { data, error } = await supabase
            .from('wishlist')
            .select('*')
            .eq('user_id', buyerId)
            .eq('product_id', productId);

        if (!error && data.length > 0) {
            isWishlisted = true;
        }
    }

    async function toggleWishlist() {
        if (isWishlisted) {
            await supabase
                .from('wishlist')
                .delete()
                .eq('user_id', buyerId)
                .eq('product_id', productId);
            isWishlisted = false;
        } else {
            await supabase.from('wishlist').insert({
                user_id: buyerId,
                product_id: productId
            });
            isWishlisted = true;
        }
    }
</script>

{#if loading}
    <p>Loading product...</p>
{:else}
    <div class="relative p-6 border rounded shadow bg-white max-w-lg mx-auto">
        <!-- ❤️ Wishlist Icon -->
        <button
            on:click={toggleWishlist}
            class="absolute top-4 left-4 text-3xl focus:outline-none"
            title="Add to Wishlist">
            {#if isWishlisted}
                ❤️
            {:else}
                🤍
            {/if}
        </button>

        <!-- Product Info -->
        <h2 class="text-2xl font-bold mb-3">{product.title}</h2>
        <p class="mb-3">{product.description}</p>
        <p class="text-green-600 font-bold mb-2">৳ {product.price}</p>
        <p class="italic text-gray-500 mb-4">{product.category}</p>

        <!-- Phone Number Input -->
        <label class="block mb-2 font-semibold">📞 Enter Your Phone Number:</label>
        <input
            type="text"
            bind:value={buyerPhone}
            placeholder="Your Phone Number"
            class="border p-2 mb-3 w-full rounded"
        />

        <button class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded w-full">
            Buy Now
        </button>
    </div>
{/if}
