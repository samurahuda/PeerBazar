<script lang="ts">
    import type { Notification } from '$lib/models/notificationModel';

    export let note: Notification;
</script>

<li class="border rounded p-4 bg-yellow-50 shadow">
    <p class="font-semibold">{note.message}</p>
    {#if note.buyer_phone}
        <p class="text-green-700">📞 Buyer/Applicant Phone: {note.buyer_phone}</p>
    {/if}
    {#if note.type === 'purchase'}
        <p class="text-blue-500 text-sm">🛍 Purchase Notification</p>
    {:else if note.type === 'job'}
        <p class="text-purple-500 text-sm">💼 Volunteer Application</p>
    {:else if note.type === 'giveaway_claim'}
        <p class="text-green-500 text-sm">🎁 Giveaway Claim</p>
    {/if}
    <small class="text-gray-500">{new Date(note.created_at).toLocaleString()}</small>
</li>
