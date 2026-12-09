"use client";
import { useState } from "react";
import Link from "next/link";
import { Product, inr, waLink, BRAND, kgLabel, salePrice } from "@/lib/products";
import PriceTag from "./PriceTag";
import { useCart } from "@/lib/cart";
import KgSelect from "./KgSelect";
export default function ProductActions({ p }: { p: Product }) {
  const { add } = useCart();
  const [kg, setKg] = useState(1); const [done, setDone] = useState(false);
  return (
    <div>
      <p className="price big"><PriceTag p={p} /></p>
      <div className="row"><KgSelect value={kg} onChange={setKg} /><b>Total: {inr(salePrice(p) * kg)}</b></div>
      <div className="row">
        <button className="btn" onClick={() => { add(p.id, kg); setDone(true); }}>Add to cart</button>
        <a className="btn ghost" target="_blank" rel="noopener"
          href={waLink(`Hello ${BRAND}, I would like to order:\n\n${p.name} - ${kgLabel(kg)}\n\nTotal Amount: ${inr(salePrice(p) * kg)}\n\nPlease confirm availability.`)}>Order on WhatsApp</a>
      </div>
      {done && <p role="status">Added to cart. <Link href="/cart">View cart</Link></p>}
    </div>
  );
}
