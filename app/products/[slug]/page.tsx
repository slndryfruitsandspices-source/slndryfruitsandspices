import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products, bySlug, categories } from "@/lib/products";
import ProductImage from "@/components/ProductImage";
import ProductActions from "@/components/ProductActions";
export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = bySlug(params.slug);
  return p ? { title: p.name, description: p.description } : {};
}
export default function Detail({ params }: { params: { slug: string } }) {
  const p = bySlug(params.slug); if (!p) notFound();
  return (
    <section className="wrap sec detail">
      <div className="thumb big"><ProductImage src={p.image} name={p.name} /></div>
      <div>
        <small>{p.category} · SKU {p.sku}</small><h1>{p.name}</h1><p>{p.description}</p>
        <h2>Benefits</h2><ul>{p.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
        <ProductActions p={p} />
      </div>
    </section>
  );
}
