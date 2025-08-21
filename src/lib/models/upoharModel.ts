export interface Upohar {
    id: number;
    seller_id: string;
    title: string;
    description: string;
    image_url?: string; // Optional, as it might not always be present or could be added later
    created_at: string;
}

export interface UpoharApplication {
    id: number;
    upohar_post_id: number;
    applicant_phone: string;
    created_at: string;
}