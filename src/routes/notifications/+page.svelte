<script lang="ts">
    import { supabase } from '$lib/supabaseClient';
    import { onMount } from 'svelte';

    // Temporary static seller ID (replace later with authentication)
    const SELLER_ID = 'demo-seller-123';

    let notifications: any[] = [];
    let loading = true;

    // ✅ Load notifications when page mounts
    onMount(async () => {
        await loadNotifications();
    });

    // ✅ Fetch notifications for the logged-in seller
    async function loadNotifications() {
        const { data, error } = await supabase
            .from('notifications')
            .select(`
                id,
                type,
                message,
                buyer_phone,
                created_at,
                product_id,
                job_id
            `)
            .eq('seller_id', SELLER_ID)   // ✅ Fetch only for this seller
            .order('created_at', { ascending: false });

        if (error) {
            console.error('❌ Failed to load notifications:', error.message);
        } else {
            notifications = data || [];
        }
        loading = false;
    }
</script>

<div class="p-6">
    <h2 class="text-3xl font-bold mb-4 text-pink-600">🔔 Notifications</h2>

    {#if loading}
        <p>Loading notifications...</p>
    {:else if notifications.length === 0}
        <p class="text-gray-500 italic">No notifications yet.</p>
    {:else}
        <ul class="space-y-4">
            {#each notifications as note}
                <li class="border rounded p-4 bg-yellow-50 shadow">
                    <p class="font-semibold">{note.message}</p>
                    {#if note.buyer_phone}
                        <p class="text-green-700">📞 Buyer/Applicant Phone: {note.buyer_phone}</p>
                    {/if}
                    {#if note.type === 'purchase'}
                        <p class="text-blue-500 text-sm">🛍 Purchase Notification</p>
                    {:else if note.type === 'job'}
                        <p class="text-purple-500 text-sm">💼 Volunteer Application</p>
                    {/if}
                    <small class="text-gray-500">{new Date(note.created_at).toLocaleString()}</small>
                </li>
            {/each}
        </ul>
    {/if}
</div>
