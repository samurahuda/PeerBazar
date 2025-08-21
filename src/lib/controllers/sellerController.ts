import * as sellerService from '$lib/services/sellerService';

export async function getSellerListings() {
    return sellerService.getSellerListings();
}

export async function createListing(formData: FormData) {
    await sellerService.createListing(formData);
}

export async function updateListing(formData: FormData) {
    await sellerService.updateListing(formData);
}

export async function deleteListing(formData: FormData) {
    await sellerService.deleteListing(formData);
}

export async function createVolunteerJob(formData: FormData) {
    await sellerService.createVolunteerJob(formData);
}

export async function createGiveawayPost(formData: FormData) {
    await upoharController.createGiveawayPost(formData);
}