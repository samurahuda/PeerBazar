import { fail } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import {
    getSellerListings,
    createListing,
    updateListing,
    deleteListing,
    createVolunteerJob
} from '$lib/controllers/sellerController';
import { createGiveawayPost } from '$lib/controllers/upoharController';
import { createGiveawayPost } from '$lib/controllers/upoharController';

// Load seller's listings
export const load: PageServerLoad = async () => {
    try {
        const myListings = await getSellerListings();
        return { myListings };
    } catch (error) {
        return fail(500, { message: 'Failed to load your listings.' });
    }
};

// Define form actions
export const actions: Actions = {
    createListing: async ({ request }) => {
        try {
            const formData = await request.formData();
            await createListing(formData);
            return { success: true, message: 'Product created successfully!' };
        } catch (error: any) {
            return fail(400, { message: error.message });
        }
    },

    updateListing: async ({ request }) => {
        try {
            const formData = await request.formData();
            await updateListing(formData);
            return { success: true, message: 'Product updated successfully!' };
        } catch (error: any) {
            return fail(400, { message: error.message });
        }
    },

    deleteListing: async ({ request }) => {
        try {
            const formData = await request.formData();
            await deleteListing(formData);
            return { success: true, message: 'Product deleted successfully!' };
        } catch (error: any) {
            return fail(400, { message: error.message });
        }
    },

    createVolunteerJob: async ({ request }) => {
        try {
            const formData = await request.formData();
            await createVolunteerJob(formData);
            return { success: true, message: 'Job posted successfully!' };
        } catch (error: any) {
            return fail(400, { message: error.message });
        }
    },

    postGiveaway: async ({ request }) => {
        try {
            const formData = await request.formData();
            await createGiveawayPost(formData);
            return { success: true, message: 'Giveaway posted successfully!' };
        } catch (error: any) {
            return fail(400, { message: error.message });
        }
    }
};
