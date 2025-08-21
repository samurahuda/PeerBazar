import { error, fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import {getUpoharPostById,claimGiveaway as claimGiveawayUsecase}
from '$lib/controllers/upoharController';

export const load: PageServerLoad = async ({ params }) => {
  const postId = Number(params.id);
  if (!Number.isFinite(postId)) {
    throw error(400, 'Invalid giveaway id');
  }

  const giveaway = await getUpoharPostById(postId);
  if (!giveaway) {
    throw error(404, 'Giveaway not found');
  }

  // must be plain/serializable
  return {
    giveaway: {
      id: giveaway.id,
      seller_id: giveaway.seller_id,
      title: giveaway.title,
      description: giveaway.description ?? null,
      image_url: giveaway.image_url ?? null,
      created_at: String(giveaway.created_at)
    }
  };
};

export const actions: Actions = {
  // form posts to ?/claimGiveaway
  claimGiveaway: async ({ request }) => {
    try {
      const formData = await request.formData();
      await claimGiveawayUsecase(formData);
      return { success: true, message: 'Giveaway claimed successfully!' };
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      return fail(400, { message: msg });
    }
  }
};
