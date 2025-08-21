import * as upoharRepo from '$lib/repositories/upoharRepository';
import type { Upohar } from '$lib/models/upoharModel';
import { supabase } from '$lib/server/supabaseClient';
import * as notificationService from '$lib/services/notificationService'; // Assuming this service exists
import type { Notification } from '$lib/models/notificationModel';

export async function getUpoharPosts(): Promise<Upohar[]> {
    return upoharRepo.getUpoharPosts();
}

export async function getUpoharPostById(upoharId: number): Promise<Upohar | null> {
    return upoharRepo.getUpoharPostById(upoharId);
}

export async function createUpoharApplication(application: { upohar_post_id: number; applicant_phone: string }): Promise<void> {
    await upoharRepo.createUpoharApplication(application.upohar_post_id, application.applicant_phone);

    // Fetch giveaway details for notification
    const giveaway = await upoharRepo.getUpoharPostById(application.upohar_post_id);
    if (giveaway) {
        const message = `A giveaway claimed for "${giveaway.title}". Phone: ${application.applicant_phone} 📞 Buyer/Applicant Phone: ${application.applicant_phone} 💼 Giveaway claim.`;
        
        const notification: Omit<Notification, 'created_at'> = {
            type: 'giveaway_claim',
            message: message,
            buyer_phone: application.applicant_phone,
            upohar_id: giveaway.id,
            seller_id: giveaway.seller_id,
        };
        await notificationService.createNotification(notification);
    }
}

export async function createGiveawayPostService(title: string, description: string, seller_id: string, imageFile: File): Promise<void> {
    let image_url: string | null = null;

    if (imageFile) {
        const fileExt = imageFile.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${seller_id}/${fileName}`;

        const { data, error } = await supabase.storage.from('product-images').upload(filePath, imageFile, {
            cacheControl: '3600',
            upsert: false
        });

        if (error) {
            console.error('Error uploading image:', error.message);
            throw new Error('Failed to upload image.');
        }

        const { data: publicUrlData } = supabase.storage.from('product-images').getPublicUrl(filePath);
        image_url = publicUrlData.publicUrl;
    }

    await upoharRepo.createUpoharPost({
        title,
        description,
        seller_id,
        image_url: image_url || undefined // Pass undefined if no image_url
    });
}