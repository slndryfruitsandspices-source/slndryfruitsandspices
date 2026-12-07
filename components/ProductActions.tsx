"use client";
import { useState } from "react";
import Link from "next/link";
import { Product, priceFor, inr, waLink, BRAND } from "@/lib/products";
import { useCart } from "@/lib/cart";
export default function ProductActions({ p }: { p: Product }) {
  const { add } = useCart();
  const opts = p.options?.length ? p.options : [{ weight: p.weight, price: p.price }];
  const [w, setW] = useState(p.weight); const [qty, setQty] = useState(1); const [done, setDone] = useState(false);
  const price = priceFor(p, w);
  return (
    <div>
      <p className="price big">{inr(price * qty)}</p>
      <div className="row" role="radiogroup" aria-label="Weight">
        {opts.map((o) => <button key={o.weight} role="radio" aria-checked={w === o.weight}
          className={"chip" + (w === o.weight ? " on" : "")} onClick={() => setW(o.weight)}>{o.weight} · {inr(o.price)}</button>)}
      </div>
      <div className="row">
        <div className="qty"><button aria-label="Decrease" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
          <span>{qty}</span><button aria-label="Increase" onClick={() => setQty(qty + 1)}>+</button></div>
        <button className="btn" onClick={() => { add(p.id, w, qty); setDone(true); }}>Add to cart</button>
        <a className="btn ghost" target="_blank" rel="noopener"
          href={waLink(`Hello ${BRAND}, I would like to order:\n\n${p.name} (${w}) x ${qty}\n\nTotal Amount: ${inr(price * qty)}\n\nPlease confirm availability.`)}>Order on WhatsApp</a>
      </div>
      {done && <p role="status">Added to cart. <Link href="/cart">View cart</Link></p>}
    </div>
  );
}
