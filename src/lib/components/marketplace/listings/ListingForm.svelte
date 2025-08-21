<script lang="ts">
    import type { Listing } from '$lib/models/listingModel';

    export let onSubmit: (formData: FormData) => Promise<void>;
    export let initialData: Partial<Listing> = {};
    export let isEdit: boolean = false;
</script>

<form on:submit|preventDefault={e => onSubmit(new FormData(e.target as HTMLFormElement))}>
    {#if isEdit}
        <input type="hidden" name="id" value={initialData.id} />
    {/if}
    <input name="title" placeholder="Title" class="border p-2 mb-3 w-full rounded" required value={initialData.title || ''} />
    <input name="category" placeholder="Category" class="border p-2 mb-3 w-full rounded" required value={initialData.category || ''} />
    <input
        name="price"
        type="number"
        placeholder="Price"
        class="border p-2 mb-3 w-full rounded"
        required
        value={initialData.price || ''}
    />
    <textarea
        name="description"
        placeholder="Description"
        class="border p-2 mb-3 w-full rounded"
        required
    >{initialData.description || ''}</textarea>
    {#if !isEdit}
        <input
            name="imageFile"
            type="file"
            accept="image/*"
            class="border p-2 mb-3 w-full rounded bg-white"
            required
        />
    {/if}
    <button type="submit" class="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded w-full">
        {isEdit ? 'Save Changes' : 'Post Product'}
    </button>
</form>
