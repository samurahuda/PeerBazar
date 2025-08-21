<script lang="ts">
    export let count: number = 0;
</script>

<div class="relative">
    <a href="/marketplace/seller/notifications" class="text-white hover:text-pink-200">
        🔔
        {#if count > 0}
            <span class="absolute -top-1 -right-1 bg-red-500 text-xs rounded-full px-1">{count}</span>
        {/if}
    </a>
</div>
