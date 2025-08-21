<script lang="ts">
    import { enhance } from '$app/forms';
    import { invalidateAll } from '$app/navigation';
    import ListingForm from '$lib/components/marketplace/listings/ListingForm.svelte';

    export let data; // Data from +page.server.ts
    export let form; // Form action result

    // Handle form submission result
    $: if (form?.success) {
        alert(form.message);
        invalidateAll(); // Refresh data on seller dashboard if needed
    } else if (form?.message) {
        alert(`Error: ${form.message}`);
    }

    async function handleUpdateListing(formData: FormData) {
        const response = await fetch('?/updateListing', {
            method: 'POST',
            body: formData
        });
        const result = await response.json();
        if (result.success) {
            alert(result.message);
            invalidateAll(); // Invalidate data on the current page
            // Optionally, redirect back to seller dashboard after successful update
            // goto('/marketplace/seller');
        } else {
            alert(`Error: ${result.message}`);
        }
    }
</script>

<div class="p-6 bg-blue-100 rounded shadow max-w-lg mx-auto mb-8">
    <h2 class="text-2xl font-bold mb-4 text-center">✏️ Edit Product</h2>
    {#if data.product}
        <ListingForm onSubmit={handleUpdateListing} initialData={data.product} isEdit={true} />
    {:else}
        <p>Product not found.</p>
    {/if}
</div>