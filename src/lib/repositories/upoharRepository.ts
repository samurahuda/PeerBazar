import { supabase } from '$lib/server/supabaseClient';
import type { Upohar, UpoharApplication } from '$lib/models/upoharModel';

export async function getUpoharPosts(): Promise<Upohar[]> {
    const { data, error } = await supabase
        .from('upohar_post')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching giveaway posts from repository:', error.message);
        throw new Error('Failed to fetch giveaway posts.');
    }
    return data || [];
}

export async function createUpoharPost(upohar: Omit<Upohar, 'id' | 'created_at'>): Promise<void> {
    const { error } = await supabase.from('upohar_post').insert({
        seller_id: upohar.seller_id,
        title: upohar.title,
        description: upohar.description,
        image_url: upohar.image_url
    });

    if (error) {
        console.error('Failed to post giveaway in repository:', error.message);
        throw new Error('Failed to post giveaway.');
    }
}

export async function getUpoharPostById(upoharId: number): Promise<Upohar | null> {
    const { data, error } = await supabase
        .from('upohar_post')
        .select('*')
        .eq('id', upoharId)
        .single();

    if (error) {
        console.error('Error loading giveaway post from repository:', error.message);
        throw new Error('Failed to load giveaway post details.');
    }
    return data;
}

export async function createUpoharApplication(upoharId: number, applicantPhone: string): Promise<void> {
    const { error } = await supabase
        .from('upohar_apply')
        .insert([{ upohar_post_id: upoharId, applicant_phone: applicantPhone }]);

    if (error) {
        console.error('Error creating giveaway application in repository:', error); // Log the full error object
        throw new Error('Failed to create giveaway application: ' + error.message); // Include Supabase error message
    }
}