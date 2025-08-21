export interface Listing {
    id: number;
    title: string;
    description: string;
    price: number;
    category: string;
    image_url?: string;
    is_sold: boolean;
    seller_id: string;
}
