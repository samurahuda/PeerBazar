<script lang="ts">
    import { enhance } from '$app/forms';
    import Input from '$lib/components/ui/input/Input.svelte';
    import Button from '$lib/components/ui/button/Button.svelte';
    import EmptyState from '$lib/components/marketplace/common/EmptyState.svelte';

    export let data;
    export let form; // Form action result

    let applicantPhone = '';

    // Handle form submission result
    $: if (form?.success) {
        alert(form.message);
        applicantPhone = ''; // Clear input on success
    } else if (form?.message) {
        alert(`Error: ${form.message}`);
    }
</script>

<!-- ✅ UI -->
{#if !data.job}
    <EmptyState message="Job not found." icon="❌" />
{:else}
    <div class="p-6 border rounded shadow bg-white max-w-lg mx-auto">
        <h2 class="text-2xl font-bold mb-3">{data.job.job_title}</h2>
        <p class="mb-4">{data.job.description}</p>

        <form method="POST" action="?/applyForJob" use:enhance>
            <input type="hidden" name="jobId" value={data.job.id} />
            <input type="hidden" name="jobTitle" value={data.job.job_title} />
            <input type="hidden" name="sellerId" value={data.job.seller_id} />

            <label class="block mb-2 font-semibold">📞 Enter Your Phone Number:</label>
            <Input
                type="text"
                bind:value={applicantPhone}
                placeholder="Your Phone Number"
                name="applicantPhone"
                required
            />

            <Button
                type="submit"
                variant="primary"
                class="w-full mt-3"
            >
                Apply for Job
            </Button>
        </form>
    </div>
{/if}
