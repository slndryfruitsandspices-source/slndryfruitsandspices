import type { Metadata } from "next";
import { products } from "@/lib/products";
import ProductBrowser from "@/components/ProductBrowser";
export const metadata: Metadata = { title: "Shop all products" };
export default function Products() {
  return <section className="wrap sec"><h1>Shop</h1><ProductBrowser items={products} /></section>;
}
