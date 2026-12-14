export type Product = {
  id: string; name: string; slug: string; description: string | null;
  price: number; compare_at_price: number | null; category: string;
  image_url: string; sizes: string[]; colors: string[]; stock: number;
  featured: boolean; created_at?: string;
};
export type CartItem = { product: Product; quantity: number; size: string; color: string };
export type Order = {
  id: string; order_number: string; status: string; total: number;
  payment_method: string; created_at: string;
};