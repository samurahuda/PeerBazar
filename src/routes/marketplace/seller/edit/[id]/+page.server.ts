import { fail } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import { updateListing } from '$lib/controllers/sellerController';
import { getProductById } from '$lib/services/listingService'; // Import from listingService

export const load: PageServerLoad = async ({ params }) => {
    try {
        const productId = Number(params.id);
        const product = await getProductById(productId); // Fetch product details using listingService

        if (!product) {
            return fail(404, { message: 'Product not found.' });
        }
        return { product };
    } catch (error: any) {
        return fail(500, { message: error.message });
    }
};

export const actions: Actions = {
    updateListing: async ({ request }) => {
        try {
            const formData = await request.formData();
            await updateListing(formData); // Use existing updateListing logic from sellerController
            return { success: true, message: 'Product updated successfully!' };
        } catch (error: any) {
            return fail(400, { message: error.message });
        }
    }
};