<script lang="ts">
    // Props for the header, e.g., title, user info, notification count
    export let title: string = "PeerBazar Marketplace";
    export let showNotifications: boolean = false;
    export let notificationCount: number = 0;
</script>

<header class="bg-pink-600 text-white p-4 shadow-md flex justify-between items-center">
    <h1 class="text-2xl font-bold">{title}</h1>
    {#if showNotifications}
        <div class="relative">
            <a href="/marketplace/seller/notifications" class="text-white hover:text-pink-200">
                🔔
                {#if notificationCount > 0}
                    <span class="absolute -top-1 -right-1 bg-red-500 text-xs rounded-full px-1">{notificationCount}</span>
                {/if}
            </a>
        </div>
    {/if}
</header>
