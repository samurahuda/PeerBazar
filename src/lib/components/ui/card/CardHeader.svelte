<script lang="ts">
    export let title: string = "";
</script>

<div class="pb-2 mb-2 border-b">
    {#if title}
        <h2 class="text-xl font-semibold"><slot>{title}</slot></h2>
    {:else}
        <slot />
    {/if}
</div>
