<script lang="ts">
    export let onSubmit: (formData: FormData) => Promise<void>;
</script>

<form on:submit|preventDefault={e => onSubmit(new FormData(e.target as HTMLFormElement))}>
    <input
        name="title"
        placeholder="Giveaway Title"
        class="border p-2 mb-3 w-full rounded"
        required
    />
    <textarea
        name="description"
        placeholder="Giveaway Description"
        class="border p-2 mb-3 w-full rounded"
        required
    ></textarea>
    <input
        type="file"
        name="image"
        accept="image/*"
        class="border p-2 mb-3 w-full rounded"
    />
    <button type="submit" class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded w-full">
        Post Giveaway
    </button>
</form>