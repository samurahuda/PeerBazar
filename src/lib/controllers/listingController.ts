import * as listingService from '$lib/services/listingService';

export async function getProductById(productId: number) {
    return listingService.getProductById(productId);
}

export async function isProductInWishlist(productId: number) {
    return listingService.isProductInWishlist(productId);
}

export async function purchaseProduct(formData: FormData) {
    await listingService.purchaseProduct(formData);
}