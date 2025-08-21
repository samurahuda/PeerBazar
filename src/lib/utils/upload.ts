import { supabase } from '$lib/server/supabaseClient';

export async function uploadProductImage(imageFile: File): Promise<string | null> {
    if (!imageFile) return null;
    const fileName = `products/${Date.now()}-${imageFile.name}`;
    
    const { error: uploadError } = await supabase.storage.from('product-images').upload(fileName, imageFile);
    if (uploadError) {
        console.error('Image upload failed:', uploadError.message);
        return null;
    }

    const { data: publicUrlData } = supabase.storage.from('product-images').getPublicUrl(fileName);
    return publicUrlData?.publicUrl || null;
}
