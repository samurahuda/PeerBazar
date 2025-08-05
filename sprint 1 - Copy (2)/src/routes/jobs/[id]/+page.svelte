<script lang="ts">
    import { supabase } from '$lib/supabaseClient';
    import { page } from '$app/stores';
    import { onMount } from 'svelte';

    let job: any = {};
    let applicantPhone = '';
    let loading = true;
    let jobId: number;

    $: jobId = Number($page.params.id);

    // ✅ Load job details on mount
    onMount(async () => {
        const { data, error } = await supabase
            .from('volunteer_posts')
            .select('*')
            .eq('id', jobId)
            .single();

        if (!error) {
            job = data;
        } else {
            console.error('❌ Failed to load job details:', error.message);
        }
        loading = false;
    });

    // ✅ Apply for job and notify seller
    async function applyForJob() {
        if (!applicantPhone) {
            alert('⚠️ Please enter your phone number.');
            return;
        }

        // Insert job application record
        const { error: appError } = await supabase
            .from('volunteer_applications')
            .insert([{ job_id: jobId, applicant_phone: applicantPhone }]);

        if (appError) {
            alert('❌ Failed to apply for the job.');
            console.error(appError.message);
            return;
        }

        // Notify seller about job application
        const message = `A volunteer applied for "${job.job_title}". Phone: ${applicantPhone}`;
        const { error: notifyError } = await supabase
            .from('notifications')
            .insert([
                {
                    message,
                    buyer_phone: applicantPhone,
                    job_id: jobId,
                    type: 'job'
                }
            ]);

        if (notifyError) {
            alert('❌ Failed to notify seller.');
            console.error(notifyError.message);
        } else {
            alert('✅ Job application sent successfully!');
            applicantPhone = '';
        }
    }
</script>

<!-- ✅ UI -->
{#if loading}
    <p>Loading job details...</p>
{:else}
    <div class="p-6 border rounded shadow bg-white max-w-lg mx-auto">
        <h2 class="text-2xl font-bold mb-3">{job.job_title}</h2>
        <p class="mb-4">{job.description}</p>

        <label class="block mb-2 font-semibold">📞 Enter Your Phone Number:</label>
        <input
            type="text"
            bind:value={applicantPhone}
            placeholder="Your Phone Number"
            class="border p-2 mb-3 w-full rounded"
        />

        <button
            on:click={applyForJob}
            class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded w-full"
        >
            Apply for Job
        </button>
    </div>
{/if}
