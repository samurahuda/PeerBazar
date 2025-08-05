<script lang="ts">
    import { supabase } from '$lib/supabaseClient';
    import { onMount } from 'svelte';

    const SELLER_ID = 'demo-seller-123';

    // State variables
    let title = '';
    let description = '';
    let price: number = 0;
    let category = '';
    let imageFile: File | null = null;

    let jobTitle = '';
    let jobDescription = '';

    let myItems: any[] = [];
    let notifications: any[] = []; // ✅ Notifications state
    let loadingProduct = false;
    let loadingJob = false;
    let loadingNotifications = true;

    // ✅ Load products and notifications
    onMount(async () => {
        await loadMyListings();
        await loadNotifications();
    });

    // ✅ Upload Image to Supabase
    async function uploadImage(): Promise<string | null> {
        if (!imageFile) return null;
        const fileName = `products/${Date.now()}-${imageFile.name}`;
        const { error } = await supabase.storage.from('product-images').upload(fileName, imageFile);
        if (error) {
            console.error('❌ Image upload failed:', error.message);
            alert('❌ Failed to upload image.');
            return null;
        }
        const { data: publicUrl } = supabase.storage.from('product-images').getPublicUrl(fileName);
        return publicUrl?.publicUrl || null;
    }

    // ✅ Post Product
    async function postItem() {
        if (!title || !category || !price || !description || !imageFile) {
            alert('⚠️ Please fill all product fields and upload an image.');
            return;
        }
        loadingProduct = true;
        const imageUrl = await uploadImage();
        if (!imageUrl) { loadingProduct = false; return; }

        const { error } = await supabase.from('listings').insert({
            title, description, price, category,
            image_url: imageUrl, is_sold: false, seller_id: SELLER_ID
        });

        loadingProduct = false;
        if (error) {
            console.error('❌ Failed to post product:', error.message);
            alert('❌ Failed to post product.');
        } else {
            alert('✅ Product posted successfully!');
            resetProductForm();
            await loadMyListings();
        }
    }

    // ✅ Post Volunteer Job
    async function postJob() {
        if (!jobTitle || !jobDescription) {
            alert('⚠️ Please fill all job fields.');
            return;
        }
        loadingJob = true;
        const { error } = await supabase.from('volunteer_posts').insert({
            job_title: jobTitle,
            description: jobDescription,
            seller_id: SELLER_ID
        });

        loadingJob = false;
        if (error) {
            console.error('❌ Failed to post job:', error.message);
            alert('❌ Failed to post job.');
        } else {
            alert('✅ Job posted successfully!');
            resetJobForm();
        }
    }

    // ✅ Load Listings
    async function loadMyListings() {
        const { data, error } = await supabase
            .from('listings')
            .select('*')
            .eq('seller_id', SELLER_ID)
            .order('id', { ascending: false });

        if (!error) myItems = data || [];
        else console.error('❌ Failed to load listings:', error.message);
    }

    // ✅ Load Notifications (INLINE)
    async function loadNotifications() {
        const { data, error } = await supabase
            .from('notifications')
            .select('message, buyer_phone, created_at')
            .order('created_at', { ascending: false });

        if (!error) notifications = data || [];
        else console.error('❌ Failed to load notifications:', error.message);

        loadingNotifications = false;
    }

    function resetProductForm() { title = ''; description = ''; price = 0; category = ''; imageFile = null; }
    function resetJobForm() { jobTitle = ''; jobDescription = ''; }
</script>

<!-- Seller Dashboard -->
<h1 class="text-3xl font-bold text-pink-600 mb-6">Seller Dashboard</h1>

<!-- Product Form -->
<div class="p-6 bg-pink-100 rounded shadow max-w-lg mx-auto mb-8">
    <h2 class="text-2xl font-bold mb-4 text-center">📦 Add Product</h2>
    <input type="text" bind:value={title} placeholder="Title" class="border p-2 mb-3 w-full rounded" />
    <input type="text" bind:value={category} placeholder="Category" class="border p-2 mb-3 w-full rounded" />
    <input type="number" bind:value={price} placeholder="Price" class="border p-2 mb-3 w-full rounded" />
    <textarea bind:value={description} placeholder="Description" class="border p-2 mb-3 w-full rounded"></textarea>
    <input type="file" accept="image/*" on:change={(e) => imageFile = e.target.files[0]} class="border p-2 mb-3 w-full rounded bg-white" />

    <button on:click={postItem} class="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded w-full" disabled={loadingProduct}>
        {loadingProduct ? 'Posting...' : 'Post Product'}
    </button>
</div>

<!-- Volunteer Job Form -->
<div class="p-6 bg-purple-100 rounded shadow max-w-lg mx-auto mb-8">
    <h2 class="text-2xl font-bold mb-4 text-center">💼 Post Volunteer Job</h2>
    <input type="text" bind:value={jobTitle} placeholder="Job Title" class="border p-2 mb-3 w-full rounded" />
    <textarea bind:value={jobDescription} placeholder="Job Description" class="border p-2 mb-3 w-full rounded"></textarea>

    <button on:click={postJob} class="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded w-full" disabled={loadingJob}>
        {loadingJob ? 'Posting...' : 'Post Job'}
    </button>
</div>

<!-- Listings -->
<h2 class="text-2xl font-bold mb-4">📋 My Listings</h2>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
    {#each myItems as item}
        <div class="border p-4 bg-white shadow rounded">
            {#if item.image_url}
                <img src={item.image_url} alt={item.title} class="w-full h-40 object-cover rounded mb-3" />
            {/if}
            <h3 class="font-semibold text-lg">{item.title}</h3>
            <p>{item.description}</p>
            <p class="text-green-600 font-bold mt-1">৳ {item.price}</p>
            <p class="italic text-sm text-gray-500">{item.category}</p>
            {#if item.is_sold}
                <p class="text-red-500 mt-2 font-semibold">✅ Sold</p>
            {:else}
                <p class="text-yellow-600 mt-2 font-semibold">🛒 Available</p>
            {/if}
        </div>
    {/each}
</div>

<!-- 🔔 Inline Notifications -->
<h2 class="text-2xl font-bold mb-4">🔔 Notifications</h2>
{#if loadingNotifications}
    <p>Loading notifications...</p>
{:else if notifications.length === 0}
    <p class="text-gray-500 italic">No notifications yet.</p>
{:else}
    <ul class="space-y-3">
        {#each notifications as note}
            <li class="border rounded p-3 bg-yellow-50 shadow">
                <p>{note.message}</p>
                <p class="text-green-700 font-semibold">📞 Buyer Phone: {note.buyer_phone}</p>
                <small class="text-gray-500">{new Date(note.created_at).toLocaleString()}</small>
            </li>
        {/each}
    </ul>
{/if}
