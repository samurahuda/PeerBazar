<script lang="ts">
    import type { Job } from '$lib/models/jobModel';

    export let onSubmit: (formData: FormData) => Promise<void>;
    export let initialData: Partial<Job> = {};
    export let isEdit: boolean = false;
</script>

<form on:submit|preventDefault={e => onSubmit(new FormData(e.target as HTMLFormElement))}>
    {#if isEdit}
        <input type="hidden" name="id" value={initialData.id} />
    {/if}
    <input
        name="jobTitle"
        placeholder="Job Title"
        class="border p-2 mb-3 w-full rounded"
        required
        value={initialData.job_title || ''}
    />
    <textarea
        name="jobDescription"
        placeholder="Job Description"
        class="border p-2 mb-3 w-full rounded"
        required
    >{initialData.description || ''}</textarea>
    <button type="submit" class="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded w-full">
        {isEdit ? 'Save Changes' : 'Post Job'}
    </button>
</form>
