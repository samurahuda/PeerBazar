<script lang="ts">
    export let padding: string = "p-4";
    export let shadow: string = "shadow";
    export let bgColor: string = "bg-white";
</script>

<div class="border rounded {padding} {shadow} {bgColor}">
    <slot />
</div>
