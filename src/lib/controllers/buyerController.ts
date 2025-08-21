import * as buyerService from '$lib/services/buyerService';

export async function getAvailableListings(
    searchTerm?: string,
    category?: string,
    minPrice?: number,
    maxPrice?: number
) {
    return buyerService.getAvailableListings(searchTerm, category, minPrice, maxPrice);
}

export async function getWishlist() {
    return buyerService.getWishlist();
}

export async function getWishlistItems() {
    return buyerService.getWishlistItems();
}

export async function addToWishlist(formData: FormData) {
    const productId = Number(formData.get('productId'));
    if (!productId) {
        throw new Error('Invalid Product ID.');
    }
    await buyerService.addToWishlist(productId);
}

export async function removeFromWishlist(formData: FormData) {
    const productId = Number(formData.get('productId'));
    if (!productId) {
        throw new Error('Invalid Product ID.');
    }
    await buyerService.removeFromWishlist(productId);
}