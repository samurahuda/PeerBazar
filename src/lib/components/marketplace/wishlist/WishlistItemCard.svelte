<script lang="ts">
    import type { Listing } from '$lib/models/listingModel';

    export let item: Listing;
</script>

<div class="border rounded p-4 shadow hover:shadow-lg transition bg-white">
    <a href={`/marketplace/buyer/listing/${item.id}`} class="block">
        {#if item.image_url}
            <img src={item.image_url} alt={item.title} class="w-full h-40 object-cover rounded mb-3" />
        {/if}
        <h3 class="font-semibold text-lg">{item.title}</h3>
        <p class="truncate">{item.description}</p>
        <p class="text-green-600 font-bold">৳ {item.price}</p>
        <p class="italic text-sm text-gray-500">{item.category}</p>
    </a>
</div>
