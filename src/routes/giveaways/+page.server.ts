import { fail } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getAllUpoharPosts } from '$lib/controllers/upoharController';

export const load: PageServerLoad = async () => {
    try {
        const giveaways = await getAllUpoharPosts();
        return { giveaways };
    } catch (error: any) {
        return fail(500, { message: error.message });
    }
};