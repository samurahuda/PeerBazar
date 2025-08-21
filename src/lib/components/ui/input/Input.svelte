<script lang="ts">
    export let type: string = "text";
    export let value: string = "";
    export let placeholder: string = "";
    export let name: string = "";
    export let required: boolean = false;
    export let disabled: boolean = false;

    let baseClasses = "border p-2 w-full rounded focus:ring-pink-500 focus:border-pink-500";
</script>

<input
    {type}
    bind:value
    {placeholder}
    {name}
    {required}
    {disabled}
    class={baseClasses}
    on:input
    on:change
    on:blur
/>
