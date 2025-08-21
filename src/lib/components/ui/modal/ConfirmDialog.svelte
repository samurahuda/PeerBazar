<script lang="ts">
    export let isOpen: boolean = false;
    export let title: string = "Confirm Action";
    export let message: string = "Are you sure you want to proceed?";
    export let onConfirm: () => void = () => {};
    export let onCancel: () => void = () => {};
</script>

{#if isOpen}
    <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white p-8 rounded-lg shadow-xl max-w-sm w-full">
            <h2 class="text-xl font-bold mb-4">{title}</h2>
            <p class="mb-6">{message}</p>
            <div class="flex justify-end gap-4">
                <button on:click={onCancel} class="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded">
                    Cancel
                </button>
                <button on:click={onConfirm} class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">
                    Confirm
                </button>
            </div>
        </div>
    </div>
{/if}
