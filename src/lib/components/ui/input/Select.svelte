<script lang="ts">
    export let value: string = "";
    export let name: string = "";
    export let options: { value: string; label: string }[] = [];
    export let required: boolean = false;
    export let disabled: boolean = false;

    let baseClasses = "border p-2 w-full rounded focus:ring-pink-500 focus:border-pink-500";
</script>

<select
    bind:value
    {name}
    {required}
    {disabled}
    class={baseClasses}
    on:change
>
    {#each options as option}
        <option value={option.value}>{option.label}</option>
    {/each}
</select>
