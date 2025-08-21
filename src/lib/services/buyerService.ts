import * as listingRepo from '$lib/repositories/listingRepository';
import * as wishlistRepo from '$lib/repositories/wishlistRepository';
import type { Listing } from '$lib/models/listingModel';

const CURRENT_USER_ID = 'demo-seller-123'; // This should be replaced with real user auth

export async function getAvailableListings(
    searchTerm?: string,
    category?: string,
    minPrice?: number,
    maxPrice?: number
): Promise<Listing[]> {
    return listingRepo.getAvailableListings(searchTerm, category, minPrice, maxPrice);
}

export async function getWishlist(): Promise<Set<number>> {
    return wishlistRepo.getWishlist(CURRENT_USER_ID);
}

export async function getWishlistItems(): Promise<Listing[]> {
    const wishlistData = await wishlistRepo.getWishlistItems(CURRENT_USER_ID);
    if (!wishlistData || wishlistData.length === 0) {
        return [];
    }
    const productIds = wishlistData.map(item => item.product_id);
    const listingsData = await listingRepo.getAvailableListingsByIds(productIds); // Assuming a new function in listingRepo
    return listingsData || [];
}

export async function addToWishlist(productId: number): Promise<void> {
    await wishlistRepo.addToWishlist(CURRENT_USER_ID, productId);
}

export async function removeFromWishlist(productId: number): Promise<void> {
    await wishlistRepo.removeFromWishlist(CURRENT_USER_ID, productId);
}