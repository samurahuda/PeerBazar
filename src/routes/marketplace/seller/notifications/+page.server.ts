import { fail } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getNotifications } from '$lib/controllers/notificationController';

export const load: PageServerLoad = async () => {
    try {
        const notifications = await getNotifications();
        return { notifications };
    } catch (error: any) {
        return fail(500, { message: error.message });
    }
};
