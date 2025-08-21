<script lang="ts">
    export let message: string = "No data available.";
    export let icon: string = ""; // e.g., "🚫", "✨"
</script>

<div class="text-center p-8 text-gray-400">
    {#if icon}
        <p class="text-6xl mb-4">{icon}</p>
    {/if}
    <p class="text-xl font-medium">{message}</p>
</div>
