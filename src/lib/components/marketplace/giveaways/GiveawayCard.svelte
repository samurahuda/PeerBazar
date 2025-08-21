<script lang="ts">
    import type { Upohar } from '$lib/models/upoharModel';

    export let giveaway: Upohar;
</script>

<div class="border p-4 bg-white shadow rounded flex flex-col">
    {#if giveaway.image_url}
        <img src={giveaway.image_url} alt={giveaway.title} class="w-full h-48 object-cover mb-4 rounded" />
    {/if}
    <h3 class="text-lg font-semibold mb-2">{giveaway.title}</h3>
    <p class="text-gray-700 text-sm flex-grow mb-4">{giveaway.description}</p>
    <a href={`/giveaways/${giveaway.id}`} class="mt-auto">
        <button class="w-full bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded">
            View & Claim
        </button>
    </a>
</div>