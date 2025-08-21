import { fail } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getVolunteerJobs } from '$lib/controllers/jobController';

export const load: PageServerLoad = async () => {
    try {
        const jobs = await getVolunteerJobs();
        return { jobs };
    } catch (error: any) {
        return fail(500, { message: error.message });
    }
};
