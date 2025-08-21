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
{#if !data.giveaway}
    <EmptyState message="Giveaway not found." icon="❌" />
{:else}
    <div class="p-6 border rounded shadow bg-white max-w-lg mx-auto">
        <h2 class="text-2xl font-bold mb-3">{data.giveaway.title}</h2>
        {#if data.giveaway.image_url}
            <img src={data.giveaway.image_url} alt={data.giveaway.title} class="w-full h-64 object-cover rounded-md mb-4" />
        {/if}
        <p class="mb-4">{data.giveaway.description}</p>

        <form method="POST" action="?/claimGiveaway" use:enhance>
            <input type="hidden" name="postId" value={data.giveaway.id} />

            <label for="applicantPhoneInput" class="block mb-2 font-semibold">📞 Enter Your Phone Number:</label>
            <Input
                id="applicantPhoneInput"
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
                Claim Giveaway
            </Button>
        </form>
    </div>
{/if}
