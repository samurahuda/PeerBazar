<script lang="ts">
    import { supabase } from '$lib/supabaseClient';
    import { onMount } from 'svelte';
    import { page } from '$app/stores';

    let product: any = {};
    let buyerPhone = '';
    let loading = true;
    let isWishlisted = false;

    const buyerId = 'demo-buyer-123'; // Replace with auth later
    const productId = Number($page.params.id);

    // ✅ Load product details & wishlist status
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

        if (!error && data) {
            product = data;
        } else {
            console.error('❌ Error loading product:', error?.message);
        }
        loading = false;
    }

    async function checkIfWishlisted() {
        const { data } = await supabase
            .from('wishlist')
            .select('*')
            .eq('user_id', buyerId)
            .eq('product_id', productId);
        isWishlisted = data?.length > 0;
    }

    async function toggleWishlist() {
        if (isWishlisted) {
            await supabase.from('wishlist')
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

    async function purchaseProduct() {
        if (!buyerPhone.trim()) {
            alert('⚠️ Please enter your phone number.');
            return;
        }

        // ✅ Mark product as sold
        const { error: updateError } = await supabase
            .from('listings')
            .update({ is_sold: true })
            .eq('id', product.id);

        if (updateError) {
            console.error('❌ Failed to mark sold:', updateError.message);
            alert('❌ Failed to purchase.');
            return;
        }

        // ✅ Send notification to seller
        const { error: notifyError } = await supabase
            .from('notifications')
            .insert([{
                type: 'purchase',
                message: `${product.title} has been sold!`,
                buyer_phone: buyerPhone,
                product_id: product.id,
                seller_id: product.seller_id,
                created_at: new Date()
            }]);

        if (notifyError) {
            console.error('❌ Notify failed:', notifyError.message);
            alert('❌ Failed to notify seller.');
        } else {
            alert('✅ Purchase successful! Seller notified.');
            buyerPhone = '';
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
            {#if isWishlisted} ❤️ {:else} 🤍 {/if}
        </button>

        <!-- Product Info -->
        <h2 class="text-2xl font-bold mb-3">{product.title}</h2>
        <p class="mb-3">{product.description}</p>
        <p class="text-green-600 font-bold mb-2">৳ {product.price}</p>
        <p class="italic text-gray-500 mb-4">{product.category}</p>

        <!-- Phone Input -->
        <label class="block mb-2 font-semibold">📞 Enter Your Phone Number:</label>
        <input type="text" bind:value={buyerPhone} placeholder="Your Phone Number" class="border p-2 mb-3 w-full rounded" />

        <!-- Buy Button -->
        <button on:click={purchaseProduct} class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded w-full">
            Buy Now
        </button>
    </div>
{/if}
