<script lang="ts">
    import type { Job } from '$lib/models/jobModel';

    export let job: Job;
</script>

<li class="border p-4 bg-white shadow rounded">
    <h3 class="text-lg font-semibold">{job.job_title}</h3>
    <p class="text-gray-700">{job.description}</p>
    <a href={`/marketplace/buyer/volunteer-jobs/${job.id}`}>
        <button class="mt-2 bg-pink-500 hover:bg-pink-600 text-white px-3 py-1 rounded">
            View & Apply
        </button>
    </a>
</li>
