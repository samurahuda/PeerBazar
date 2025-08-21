export interface Notification {
    type: 'purchase' | 'job' | 'giveaway_claim';
    message: string;
    buyer_phone: string;
    product_id?: number;
    job_id?: number;
    upohar_id?: number;
    seller_id: string;
    created_at: Date;
}
