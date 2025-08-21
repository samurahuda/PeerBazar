import { fail } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import {
    getAvailableListings,
    getWishlist,
    addToWishlist,
    removeFromWishlist
} from '$lib/controllers/buyerController';

// Load listings and wishlist status
export const load: PageServerLoad = async ({ url }) => {
    try {
        const searchTerm = url.searchParams.get('search') || undefined;
        const category = url.searchParams.get('category') || undefined;
        const minPrice = url.searchParams.get('minPrice') ? parseFloat(url.searchParams.get('minPrice')!) : undefined;
        const maxPrice = url.searchParams.get('maxPrice') ? parseFloat(url.searchParams.get('maxPrice')!) : undefined;

        // Static categories for now. In a real app, fetch from DB.
        const categories = ['Book', 'Make-up', 'gadgat', 'electronics', 'circuit component', 'other'];

        const [listings, wishlistedItemIds] = await Promise.all([
            getAvailableListings(searchTerm, category, minPrice, maxPrice),
            getWishlist()
        ]);
        return { listings, wishlistedItemIds, searchTerm, category, minPrice, maxPrice, categories };
    } catch (error) {
        console.error("Error loading page data:", error);
        return fail(500, { message: 'Failed to load page data.' });
    }
};

// Define form actions
export const actions: Actions = {
    addToWishlist: async ({ request }) => {
        try {
            const formData = await request.formData();
            await addToWishlist(formData);
            return { success: true, message: 'Added to wishlist!' };
        } catch (error: any) {
            return fail(400, { message: error.message });
        }
    },

    removeFromWishlist: async ({ request }) => {
        try {
            const formData = await request.formData();
            await removeFromWishlist(formData);
            return { success: true, message: 'Removed from wishlist!' };
        } catch (error: any) {
            return fail(400, { message: error.message });
        }
    }
};