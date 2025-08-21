import * as notificationService from '$lib/services/notificationService';

export async function getNotifications() {
    return notificationService.getNotifications();
}