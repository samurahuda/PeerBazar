import * as listingRepo from '$lib/repositories/listingRepository';
import * as wishlistRepo from '$lib/repositories/wishlistRepository';
import * as notificationRepo from '$lib/repositories/notificationRepository';
import type { Listing } from '$lib/models/listingModel';
import type { Notification } from '$lib/models/notificationModel';

const CURRENT_USER_ID = 'demo-seller-123'; // This should be replaced with real user auth

export async function getProductById(productId: number): Promise<Listing | null> {
    return listingRepo.getListingById(productId);
}

export async function isProductInWishlist(productId: number): Promise<boolean> {
    const wishlist = await wishlistRepo.getWishlist(CURRENT_USER_ID);
    return wishlist.has(productId);
}

export async function purchaseProduct(formData: FormData): Promise<void> {
    const productId = Number(formData.get('productId'));
    const productTitle = formData.get('productTitle') as string;
    const sellerId = formData.get('sellerId') as string;
    const buyerPhone = formData.get('buyerPhone') as string;

    if (!buyerPhone.trim()) {
        throw new Error('Please enter your phone number.');
    }

    // Mark product as sold
    await listingRepo.updateListingSoldStatus(productId, true);

    // Remove from wishlist after purchase
    await wishlistRepo.removeFromWishlist(CURRENT_USER_ID, productId);

    // Send notification to seller
    const notification: Omit<Notification, 'created_at'> = {
        type: 'purchase',
        message: `${productTitle} has been sold!`,
        buyer_phone: buyerPhone,
        product_id: productId,
        seller_id: sellerId,
    };
    await notificationRepo.createNotification(notification);
}
