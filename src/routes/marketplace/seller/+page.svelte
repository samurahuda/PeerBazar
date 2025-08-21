<script lang="ts">
	import { enhance } from '$app/forms';
	import { invalidateAll } from '$app/navigation';
	import { browser } from '$app/environment';

	import NotificationBell from '$lib/components/marketplace/notifications/NotificationBell.svelte';
	import ListingForm from '$lib/components/marketplace/listings/ListingForm.svelte';
	import GiveawayForm from '$lib/components/marketplace/giveaways/GiveawayForm.svelte';
	import JobForm from '$lib/components/marketplace/jobs/JobForm.svelte';
	import ListingCard from '$lib/components/marketplace/listings/ListingCard.svelte';
	import Button from '$lib/components/ui/button/Button.svelte';
	import ConfirmDialog from '$lib/components/ui/modal/ConfirmDialog.svelte';

	// Data loaded from +page.server.ts
	export let data;
    export let form; // Form action result

    $: if (form?.success) {
        if (browser) {
            alert(form.message);
        }
        // Invalidate all data to refresh listings after successful post
        invalidateAll();
    } else if (form?.message) {
        if (browser) {
            alert(`Error: ${form.message}`);
        }
    }

	async function handleFormSubmit(action: string, formData: FormData) {
        console.log(`Submitting form to: ${action}`);
        const response = await fetch(action, {
            method: 'POST',
            body: formData
        });
        console.log('Server response status:', response.status);
        const result = await response.json();
        console.log('Server response body:', result);
        if (result.success) {
            alert(result.message);
            await invalidateAll();
        } else {
            alert(`Error: ${result.message}`);
        }
        return result;
    }

    async function handleCreateListing(formData: FormData) {
        await handleFormSubmit('?/createListing', formData);
    }

    async function handleDeleteListing(id: number) {
        if (confirm('Are you sure you want to delete this listing?')) {
            const formData = new FormData();
            formData.append('id', id.toString());
            await handleFormSubmit('?/deleteListing', formData);
        }
    }

    async function handleCreateVolunteerJob(formData: FormData) {
        await handleFormSubmit('?/createVolunteerJob', formData);
    }

    async function handleCreateGiveaway(formData: FormData) {
        await handleFormSubmit('?/postGiveaway', formData);
    }

</script>

<!-- Seller Dashboard -->
<div class="flex justify-between items-center mb-6">
	<h1 class="text-3xl font-bold text-pink-600">Seller Dashboard</h1>
	<NotificationBell count={0} /> <!-- Placeholder for notification count -->
</div>

<!-- Add Product Form -->
<div class="p-6 bg-pink-100 rounded shadow max-w-lg mx-auto mb-8">
	<h2 class="text-2xl font-bold mb-4 text-center">📦 Add Product</h2>
	<ListingForm onSubmit={handleCreateListing} />
</div>

<!-- Post Volunteer Job Form -->
<div class="p-6 bg-purple-100 rounded shadow max-w-lg mx-auto mb-8">
	<h2 class="text-2xl font-bold mb-4 text-center">💼 Post Volunteer Job</h2>
	<JobForm onSubmit={handleCreateVolunteerJob} />
</div>

<!-- Post Giveaway Form -->
<div class="p-6 bg-green-100 rounded shadow max-w-lg mx-auto mb-8">
    <h2 class="text-2xl font-bold mb-4 text-center">🎁 Post Giveaway</h2>
    <GiveawayForm onSubmit={handleCreateGiveaway} />
</div>

<!-- My Listings -->
<h2 class="text-2xl font-bold mb-4">📋 My Listings</h2>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
	{#each data.myListings as item}
		<div class="border p-4 bg-white shadow rounded flex flex-col">
			<ListingCard item={item} showWishlistButton={false} />
			<div class="mt-4 pt-4 border-t flex justify-end gap-2">
				<a href="/marketplace/seller/edit/{item.id}" class="btn variant-secondary btn-sm">
					Edit
				</a>
				<Button variant="danger" size="sm" on:click={() => handleDeleteListing(item.id)}>
					Delete
				</Button>
			</div>
		</div>
	{/each}
</div>