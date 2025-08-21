import * as listingRepo from '$lib/repositories/listingRepository';
import * as jobRepo from '$lib/repositories/jobRepository';
import * as uploadUtil from '$lib/utils/upload';
import type { Listing } from '$lib/models/listingModel';
import type { Job } from '$lib/models/jobModel';

const SELLER_ID = 'demo-seller-123'; // This should be replaced with real user auth

export async function getSellerListings(): Promise<Listing[]> {
    return listingRepo.getSellerListings(SELLER_ID);
}

export async function createListing(formData: FormData): Promise<void> {
    const title = formData.get('title') as string;
    const category = formData.get('category') as string;
    const price = Number(formData.get('price'));
    const description = formData.get('description') as string;
    const imageFile = formData.get('imageFile') as File;

    if (!title || !category || !price || !description || !imageFile) {
        throw new Error('Please fill all product fields and upload an image.');
    }

    const imageUrl = await uploadUtil.uploadProductImage(imageFile);
    if (!imageUrl) {
        throw new Error('Failed to upload image.');
    }

    const newListing: Omit<Listing, 'id' | 'created_at'> = {
        title, description, price, category,
        image_url: imageUrl, is_sold: false, seller_id: SELLER_ID
    };
    await listingRepo.createListing(newListing);
}

export async function updateListing(formData: FormData): Promise<void> {
    const id = Number(formData.get('id'));
    const price = Number(formData.get('price'));
    const description = formData.get('description') as string;

    if (!id || price <= 0 || !description) {
        throw new Error('Invalid data provided for update.');
    }

    const updates: Partial<Listing> = { price, description };
    await listingRepo.updateListing(id, updates);
}

export async function deleteListing(formData: FormData): Promise<void> {
    const id = Number(formData.get('id'));
    if (!id) {
        throw new Error('Invalid ID for deletion.');
    }
    await listingRepo.deleteListing(id);
}

export async function createVolunteerJob(formData: FormData): Promise<void> {
    const jobTitle = formData.get('jobTitle') as string;
    const jobDescription = formData.get('jobDescription') as string;

    if (!jobTitle || !jobDescription) {
        throw new Error('Please fill all job fields.');
    }

    const newJob: Omit<Job, 'id' | 'created_at'> = {
        job_title: jobTitle,
        description: jobDescription,
        seller_id: SELLER_ID
    };
    await jobRepo.createVolunteerJob(newJob);
}
