export interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  original_price: number | null;
  image_url: string | null;
  affiliate_link: string;
  category: string;
  is_featured: boolean;
  sort_order: number;
  created_at: string;
}

export type ProductInput = Omit<Product, "id" | "created_at">;
