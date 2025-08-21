<script lang="ts">
    export let href: string = "#";
</script>

<a href={href} class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900" role="menuitem">
    <slot />
</a>
