import * as notificationRepo from '$lib/repositories/notificationRepository';
import type { Notification } from '$lib/models/notificationModel';

const CURRENT_USER_ID = 'demo-seller-123'; // This should be replaced with real user auth

export async function getNotifications(): Promise<Notification[]> {
    return notificationRepo.getNotifications(CURRENT_USER_ID);
}

export async function createNotification(notification: Omit<Notification, 'created_at'>): Promise<void> {
    await notificationRepo.createNotification(notification);
}
