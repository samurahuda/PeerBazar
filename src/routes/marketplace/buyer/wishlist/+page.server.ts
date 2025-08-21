import { fail } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getWishlistItems } from '$lib/controllers/buyerController';

// Load user's wishlist items
export const load: PageServerLoad = async () => {
    try {
        const wishlistItems = await getWishlistItems();
        return { wishlistItems };
    } catch (error: any) {
        return fail(500, { message: error.message });
    }
};
