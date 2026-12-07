import data from "@/data/products.json";
export type Option = { weight: string; price: number };
export type Product = {
  id: number; slug: string; sku: string; name: string; category: string; price: number; weight: string;
  image: string; description: string; benefits: string[]; featured?: boolean; bestSeller?: boolean; options?: Option[];
};
export const products = data as Product[];
export const categories = Array.from(new Set(products.map((p) => p.category)));
export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
export const asset = (p: string) => (process.env.NEXT_PUBLIC_BASE_PATH || "") + p;
export const bySlug = (s: string) => products.find((p) => p.slug === s);
export const byId = (id: number) => products.find((p) => p.id === id);
export const priceFor = (p: Product, weight: string) =>
  p.options?.find((o) => o.weight === weight)?.price ?? p.price;
export const BRAND = "SLN Dry Fruits & Spices";
export const WA = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
export const waLink = (text: string) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
