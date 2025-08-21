import { createGiveawayPostService, createUpoharApplication, getUpoharPosts, getUpoharPostById } from '$lib/services/upoharService';
import type { Upohar } from '$lib/models/upoharModel';

const CURRENT_USER_ID = 'demo-seller-123'; // This should be replaced with real user auth

export async function createGiveawayPost(formData: FormData): Promise<void> {
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const image = formData.get('image') as File;

    if (!title || !description) {
        throw new Error('Title and description are required.');
    }

    // Image is optional, so we don't throw an error if it's missing
    await createGiveawayPostService(title, description, CURRENT_USER_ID, image);
}

export async function claimGiveaway(formData: FormData): Promise<void> {
    const postId = Number(formData.get('postId'));
    const applicantPhone = formData.get('applicantPhone') as string;

    if (!postId || !applicantPhone) {
        throw new Error('Post ID and phone number are required.');
    }

    await createUpoharApplication({ upohar_post_id: postId, applicant_phone: applicantPhone });
}

export async function getAllUpoharPosts(): Promise<Upohar[]> {
    return getUpoharPosts();
}

export async function getUpoharPostById(upoharId: number): Promise<Upohar | null> {
    return getUpoharPostById(upoharId);
}