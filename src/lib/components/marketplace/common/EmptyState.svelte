<script lang="ts">
    export let message: string = "No items to display.";
    export let icon: string = ""; // e.g., "📦", "❤️"
</script>

<div class="text-center p-8 text-gray-500 italic">
    {#if icon}
        <p class="text-5xl mb-4">{icon}</p>
    {/if}
    <p class="text-lg">{message}</p>
</div>
