<script lang="ts">
    export let content: string;
    let showTooltip = false;
</script>

<div class="relative inline-block">
    <div
        on:mouseenter={() => (showTooltip = true)}
        on:mouseleave={() => (showTooltip = false)}
    >
        <slot />
    </div>

    {#if showTooltip}
        <div class="absolute z-10 px-3 py-2 text-sm font-medium text-white bg-gray-700 rounded-lg shadow-sm bottom-full left-1/2 -translate-x-1/2 whitespace-nowrap">
            {content}
            <div class="absolute w-2 h-2 bg-gray-700 transform rotate-45 -translate-x-1/2 bottom-[-4px] left-1/2"></div>
        </div>
    {/if}
</div>
