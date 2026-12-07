"use client";
import Link from "next/link";
import { Product, inr, waLink, BRAND } from "@/lib/products";
import { useCart } from "@/lib/cart";
import ProductImage from "./ProductImage";
export default function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  return (
    <article className="card">
      <Link href={`/products/${p.slug}`} className="thumb"><ProductImage src={p.image} name={p.name} /></Link>
      <div className="info">
        <small>{p.category}</small>
        <h3><Link href={`/products/${p.slug}`}>{p.name}</Link></h3>
        <p className="price">{inr(p.price)} <small>/ {p.weight}</small></p>
        <div className="row">
          <button className="btn" onClick={() => add(p.id, p.weight)}>Add to cart</button>
          <a className="btn ghost" target="_blank" rel="noopener"
            href={waLink(`Hello ${BRAND}, I would like to order ${p.name} (${p.weight}) for ${inr(p.price)}.`)}>Buy on WhatsApp</a>
        </div>
      </div>
    </article>
  );
}
