"use client";
import { useState } from "react";
import Link from "next/link";
import { Product, inr, waLink, BRAND, kgLabel, salePrice } from "@/lib/products";
import PriceTag from "./PriceTag";
import { useCart } from "@/lib/cart";
import ProductImage from "./ProductImage";
import KgSelect from "./KgSelect";
export default function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  const [kg, setKg] = useState(1);
  return (
    <article className="card">
      <Link href={`/products/${p.slug}`} className="thumb"><ProductImage src={p.image} name={p.name} /></Link>
      <div className="info">
        <small>{p.category}</small>
        <h3><Link href={`/products/${p.slug}`}>{p.name}</Link></h3>
        <p className="price"><PriceTag p={p} /></p>
        <div className="row"><KgSelect value={kg} onChange={setKg} /><b>{inr(salePrice(p) * kg)}</b></div>
        <div className="row">
          <button className="btn" onClick={() => add(p.id, kg)}>Add to cart</button>
          <a className="btn ghost" target="_blank" rel="noopener"
            href={waLink(`Hello ${BRAND}, I would like to order ${p.name} - ${kgLabel(kg)} for ${inr(salePrice(p) * kg)}.`)}>Buy on WhatsApp</a>
        </div>
      </div>
    </article>
  );
}
