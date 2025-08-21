<script lang="ts">
    export let type: "button" | "submit" | "reset" = "button";
    export let disabled: boolean = false;
    export let icon: string; // e.g., "❤️", "🗑️"
    export let label: string = ""; // Accessible label for the button

    let baseClasses = "p-2 rounded-full transition-colors duration-200";
</script>

<button {type} class={baseClasses} {disabled} on:click aria-label={label}>
    <span class="text-xl">{icon}</span>
    <slot />
</button>
