<script lang="ts">
    import '../app.css';
    import favicon from '$lib/assets/favicon.svg';
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
</svelte:head>

<!-- ✅ Navigation Bar -->
<nav class="bg-pink-200 p-4 flex justify-between items-center shadow">
    <h1 class="text-2xl font-bold text-pink-700">PeerBazar</h1>
    <div class="space-x-4">
        <a href="/buyer" class="px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-700">
            Buy Items
        </a>
        <a href="/seller" class="px-4 py-2 bg-pink-400 text-white rounded hover:bg-pink-500">
            Sell Items
        </a>
    </div>
</nav>

<!-- ✅ Main Page Content -->
<main class="p-6">
    <slot /> <!-- This displays the child page (buyer/seller/product) -->
</main>
