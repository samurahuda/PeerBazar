<script lang="ts">
    export let isOpen: boolean = false;

    function toggle() {
        isOpen = !isOpen;
    }
</script>

<div class="relative inline-block text-left">
    <div on:click={toggle}>
        <slot name="trigger" />
    </div>

    {#if isOpen}
        <div class="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
            <div class="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                <slot />
            </div>
        </div>
    {/if}
</div>
