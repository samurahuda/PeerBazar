<script lang="ts">
    import { supabase } from '$lib/supabaseClient';
    import { onMount } from 'svelte';

    let jobs: any[] = [];
    let loading = true;

    // ✅ Load jobs from volunteer_posts table
    onMount(async () => {
        const { data, error } = await supabase
            .from('volunteer_posts') // Jobs table
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('❌ Error fetching jobs:', error.message);
        } else {
            jobs = data || [];
        }
        loading = false;
    });
</script>

<!-- ✅ UI for Job Listing -->
<div class="p-6">
    <h2 class="text-2xl font-bold mb-4">🎯 Part-Time Job Opportunities</h2>

    {#if loading}
        <p>Loading jobs...</p>
    {:else if jobs.length === 0}
        <p class="text-gray-500 italic">No jobs available right now.</p>
    {:else}
        <ul class="space-y-4">
            {#each jobs as job}
                <li class="border p-4 bg-white shadow rounded">
                    <h3 class="text-lg font-semibold">{job.job_title}</h3> <!-- ✅ Correct column -->
                    <p class="text-gray-700">{job.description}</p>
                    <a href={`/jobs/${job.id}`}>
                        <button class="mt-2 bg-pink-500 hover:bg-pink-600 text-white px-3 py-1 rounded">
                            View & Apply
                        </button>
                    </a>
                </li>
            {/each}
        </ul>
    {/if}
</div>
