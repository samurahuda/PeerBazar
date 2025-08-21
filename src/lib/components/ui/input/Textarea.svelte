<script lang="ts">
    export let value: string = "";
    export let placeholder: string = "";
    export let name: string = "";
    export let required: boolean = false;
    export let disabled: boolean = false;
    export let rows: number = 4;

    let baseClasses = "border p-2 w-full rounded focus:ring-pink-500 focus:border-pink-500";
</script>

<textarea
    bind:value
    {placeholder}
    {name}
    {required}
    {disabled}
    {rows}
    class={baseClasses}
    on:input
    on:change
    on:blur
></textarea>
