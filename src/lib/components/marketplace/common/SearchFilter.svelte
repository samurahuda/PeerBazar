<script lang="ts">
    export let searchTerm: string = '';
    export let onSearch: (term: string) => void = () => {};

    let currentSearchTerm = searchTerm;

    function handleSearch() {
        onSearch(currentSearchTerm);
    }
</script>

<div class="flex items-center max-w-lg mx-auto mb-8">
    <input 
        type="search" 
        bind:value={currentSearchTerm}
        on:input={handleSearch} 
        placeholder="Search for products..." 
        class="border p-2 w-full rounded-l-md focus:ring-pink-500 focus:border-pink-500"
    />
    <button on:click={handleSearch} class="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-r-md">
        Search
    </button>
</div>
