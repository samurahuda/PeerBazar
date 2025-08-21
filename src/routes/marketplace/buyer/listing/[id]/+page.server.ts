import { fail } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import {
    getProductById,
    isProductInWishlist,
    purchaseProduct
} from '$lib/controllers/listingController';
import { addToWishlist, removeFromWishlist } from '$lib/controllers/buyerController';

// Load product details
export const load: PageServerLoad = async ({ params }) => {
    try {
        const productId = Number(params.id);
        const [product, isWishlisted] = await Promise.all([
            getProductById(productId),
            isProductInWishlist(productId)
        ]);

        if (!product) {
            return fail(404, { message: 'Product not found.' });
        }

        return { product, isWishlisted };
    } catch (error: any) {
        return fail(500, { message: error.message });
    }
};

// Define form actions
export const actions: Actions = {
    purchaseProduct: async ({ request }) => {
        try {
            const formData = await request.formData();
            await purchaseProduct(formData);
            return { success: true, message: 'Purchase successful! Seller notified.' };
        } catch (error: any) {
            return fail(400, { message: error.message });
        }
    },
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
