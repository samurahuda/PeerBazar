import { supabase } from '$lib/server/supabaseClient';
import type { WishlistItem } from '$lib/models/wishlistModel';

export async function getWishlist(userId: string): Promise<Set<number>> {
    const { data, error } = await supabase
        .from('wishlist')
        .select('product_id')
        .eq('user_id', userId);

    if (error) {
        console.error('Error loading wishlist from repository:', error.message, error);
        throw new Error('Failed to load wishlist.');
    }
    return new Set(data.map((item) => item.product_id));
}

export async function getWishlistItems(userId: string): Promise<WishlistItem[]> {
    const { data, error } = await supabase
        .from('wishlist')
        .select('user_id, product_id')
        .eq('user_id', userId);

    if (error) {
        console.error('Error loading wishlist items from repository:', error.message, error);
        throw new Error(`Failed to load wishlist: ${error.message}`);
    }
    return data || [];
}

export async function addToWishlist(userId: string, productId: number): Promise<void> {
    const { error } = await supabase
        .from('wishlist')
        .insert({ user_id: userId, product_id: productId });

    if (error) {
        console.error('Error adding to wishlist in repository:', error.message);
        throw new Error(`Failed to add to wishlist. Reason: ${error.message}`);
    }
}

export async function removeFromWishlist(userId: string, productId: number): Promise<void> {
    const { error } = await supabase
        .from('wishlist')
        .delete()
        .match({ user_id: userId, product_id: productId });

    if (error) {
        console.error('Error removing from wishlist in repository:', error.message);
        throw new Error(`Failed to remove from wishlist. Reason: ${error.message}`);
    }
}
