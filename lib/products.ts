import data from "@/data/products.json";
export type Product = {
  id: number; slug: string; sku: string; name: string; category: string; price: number; weight: string;
  image: string; description: string; benefits: string[]; featured?: boolean; bestSeller?: boolean; discount?: number;
};
export const products = data as Product[];
export const categories = Array.from(new Set(products.map((p) => p.category)));
export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
export const asset = (p: string) => (process.env.NEXT_PUBLIC_BASE_PATH || "") + p;
export const DEFAULT_DISCOUNT = 5; // percent, used when a product has no "discount" field
export const discountOf = (p: Product) => (p.discount ?? DEFAULT_DISCOUNT);
export const salePrice = (p: Product) => Math.round(p.price * (1 - discountOf(p) / 100));
export const bySlug = (s: string) => products.find((p) => p.slug === s);
export const byId = (id: number) => products.find((p) => p.id === id);
export const KG_CHOICES = [0.25, 0.5, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
export const kgLabel = (k: number) => `${k} kg`;
export const BRAND = "SLN Dry Fruits & Spices";
export const WA = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
export const waLink = (text: string) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
