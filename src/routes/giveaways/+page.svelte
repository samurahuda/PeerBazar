<script lang="ts">
    import GiveawayCard from '$lib/components/marketplace/giveaways/GiveawayCard.svelte';
    import EmptyState from '$lib/components/marketplace/common/EmptyState.svelte';

    export let data;
</script>

<div class="p-6">
    <h2 class="text-3xl font-bold text-green-600 mb-6">🎉 Available Giveaways</h2>

    {#if !data.giveaways}
        <EmptyState message="Could not load giveaways." icon="❌" />
    {:else if data.giveaways.length === 0}
        <EmptyState message="No giveaways available right now." icon="🎁" />
    {:else}
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {#each data.giveaways as giveaway}
                <GiveawayCard {giveaway} />
            {/each}
        </div>
    {/if}
</div>
