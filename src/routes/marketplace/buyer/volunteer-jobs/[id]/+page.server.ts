import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import * as jobService from '$lib/services/jobService';
import * as notificationService from '$lib/services/notificationService';
import type { Notification } from '$lib/models/notificationModel';

export const load: PageServerLoad = async ({ params }) => {
    try {
        const jobId = Number(params.id);
        const job = await jobService.getJobById(jobId);

        if (!job) {
            return fail(404, { message: 'Job not found.' });
        }
        return { job };
    } catch (error: any) {
        return fail(500, { message: error.message });
    }
};

export const actions: Actions = {
    applyForJob: async ({ request }) => {
        try {
            const formData = await request.formData();
            const jobId = Number(formData.get('jobId'));
            const jobTitle = formData.get('jobTitle') as string;
            const sellerId = formData.get('sellerId') as string;
            const applicantPhone = formData.get('applicantPhone') as string;

            if (!applicantPhone.trim()) {
                return fail(400, { message: 'Please enter your phone number.' });
            }

            // Insert job application record
            await jobService.createJobApplication({
                job_id: jobId,
                applicant_phone: applicantPhone
            });

            // Notify seller about job application
            const notification: Omit<Notification, 'created_at'> = {
                type: 'job',
                message: `A volunteer applied for "${jobTitle}". Phone: ${applicantPhone}`,
                buyer_phone: applicantPhone,
                job_id: jobId,
                seller_id: sellerId,
            };
            await notificationService.createNotification(notification);

            return { success: true, message: 'Job application sent successfully!' };
        } catch (error: any) {
            console.error('Error in applyForJob action:', error.message);
            return fail(500, { message: error.message });
        }
    }
};
