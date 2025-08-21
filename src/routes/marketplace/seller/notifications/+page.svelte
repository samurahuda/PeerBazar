<script lang="ts">
    import NotificationItem from '$lib/components/marketplace/notifications/NotificationItem.svelte';
    import EmptyState from '$lib/components/marketplace/common/EmptyState.svelte';

    // Data loaded from +page.server.ts
    export let data;
</script>

<div class="p-6">
    <h2 class="text-3xl font-bold mb-4 text-pink-600">🔔 Notifications</h2>

    {#if !data.notifications}
        <EmptyState message="Could not load notifications." icon="❌" />
    {:else if data.notifications.length === 0}
        <EmptyState message="No notifications yet." icon="🔔" />
    {:else}
        <ul class="space-y-4">
            {#each data.notifications as note}
                <NotificationItem note={note} />
            {/each}
        </ul>
    {/if}
</div>