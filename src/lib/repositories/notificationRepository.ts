import { supabase } from '$lib/server/supabaseClient';
import type { Notification } from '$lib/models/notificationModel';

export async function createNotification(notification: Omit<Notification, 'created_at'>): Promise<void> {
    const { error } = await supabase
        .from('notifications')
        .insert([{ ...notification, created_at: new Date() }]);

    if (error) {
        console.error('Error creating notification in repository:', error.message);
        throw new Error('Failed to create notification.');
    }
}

export async function getNotifications(sellerId: string): Promise<Notification[]> {
    const { data, error } = await supabase
        .from('notifications')
        .select('*')
        .eq('seller_id', sellerId)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Failed to load notifications from repository:', error.message);
        throw new Error('Failed to load notifications.');
    }
    return data || [];
}
