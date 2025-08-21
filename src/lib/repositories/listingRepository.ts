import { supabase } from '$lib/server/supabaseClient';
import type { Listing } from '$lib/models/listingModel';

export async function getAvailableListings(
    searchTerm?: string,
    category?: string,
    minPrice?: number,
    maxPrice?: number
): Promise<Listing[]> {
    let query = supabase
        .from('listings')
        .select('*')
        .eq('is_sold', false);

    if (searchTerm) {
        const searchPattern = `%${searchTerm}%`;
        query = query.or(`title.ilike.${searchPattern},description.ilike.${searchPattern}`);
    }

    if (category) {
        query = query.eq('category', category);
    }

    if (minPrice !== undefined) {
        query = query.gte('price', minPrice);
    }

    if (maxPrice !== undefined) {
        query = query.lte('price', maxPrice);
    }

    const { data, error } = await query.order('id', { ascending: false });

    if (error) {
        console.error('Error loading items from repository:', error.message);
        throw new Error('Failed to load available products.');
    }
    return data || [];
}

export async function getListingById(productId: number): Promise<Listing | null> {
    const { data, error } = await supabase
        .from('listings')
        .select('*')
        .eq('id', productId)
        .single();

    if (error) {
        console.error('Error loading product from repository:', error.message);
        throw new Error('Failed to load product details.');
    }
    return data;
}

export async function getAvailableListingsByIds(productIds: number[]): Promise<Listing[]> {
    const { data, error } = await supabase
        .from('listings')
        .select('*')
        .in('id', productIds);

    if (error) {
        console.error('Error loading products by IDs from repository:', error.message);
        throw new Error('Failed to load product details by IDs.');
    }
    return data || [];
}

export async function updateListingSoldStatus(productId: number, isSold: boolean): Promise<void> {
    const { error } = await supabase
        .from('listings')
        .update({ is_sold: isSold })
        .eq('id', productId);

    if (error) {
        console.error('Error updating listing sold status in repository:', error.message);
        throw new Error(`Failed to mark as sold: ${error.message}`);
    }
}

export async function createListing(listing: Omit<Listing, 'id' | 'created_at'>): Promise<void> {
    const { error } = await supabase.from('listings').insert(listing);
    if (error) {
        console.error('Failed to post product in repository:', error.message);
        throw new Error('Failed to post product.');
    }
}

export async function updateListing(id: number, updates: Partial<Listing>): Promise<void> {
    const { error } = await supabase
        .from('listings')
        .update(updates)
        .match({ id });

    if (error) {
        console.error('Error updating item in repository:', error.message);
        throw new Error('Failed to update product.');
    }
}

export async function deleteListing(id: number): Promise<void> {
    const { error } = await supabase.from('listings').delete().match({ id });

    if (error) {
        console.error('Error deleting item in repository:', error.message);
        throw new Error('Failed to delete product.');
    }
}

export async function getSellerListings(sellerId: string): Promise<Listing[]> {
    const { data, error } = await supabase
        .from('listings')
        .select('*')
        .eq('seller_id', sellerId)
        .order('id', { ascending: false });

    if (error) {
        console.error('Error loading seller listings from repository:', error.message);
        throw new Error('Failed to load your listings.');
    }
    return data || [];
}