<script lang="ts">
    export let currentPage: number;
    export let totalPages: number;
    export let onPageChange: (page: number) => void;

    function goToPage(page: number) {
        if (page >= 1 && page <= totalPages) {
            onPageChange(page);
        }
    }
</script>

<div class="flex justify-center items-center space-x-2">
    <button
        on:click={() => goToPage(currentPage - 1)}
        disabled={currentPage === 1}
        class="px-3 py-1 rounded border bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
    >
        Previous
    </button>

    {#each Array(totalPages) as _, i}
        <button
            on:click={() => goToPage(i + 1)}
            class="px-3 py-1 rounded border {currentPage === i + 1 ? 'bg-pink-500 text-white' : 'bg-gray-100 hover:bg-gray-200'}"
        >
            {i + 1}
        </button>
    {/each}

    <button
        on:click={() => goToPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        class="px-3 py-1 rounded border bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
    >
        Next
    </button>
</div>
