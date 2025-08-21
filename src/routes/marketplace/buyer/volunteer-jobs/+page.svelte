<script lang="ts">
    import JobCard from '$lib/components/marketplace/jobs/JobCard.svelte';
    import EmptyState from '$lib/components/marketplace/common/EmptyState.svelte';

    // Data loaded from +page.server.ts
    export let data;
</script>

<!-- UI for Job Listing -->
<div class="p-6">
    <h2 class="text-2xl font-bold mb-4">🎯 Part-Time Job Opportunities</h2>

    {#if !data.jobs}
        <EmptyState message="Could not load jobs." icon="❌" />
    {:else if data.jobs.length === 0}
        <EmptyState message="No jobs available right now." icon="💼" />
    {:else}
        <ul class="space-y-4">
            {#each data.jobs as job}
                <JobCard job={job} />
            {/each}
        </ul>
    {/if}
</div>