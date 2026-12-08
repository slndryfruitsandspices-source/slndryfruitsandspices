"use client";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { byId, inr } from "@/lib/products";
import KgSelect from "@/components/KgSelect";
export default function Cart() {
  const { lines, total, setKg, remove, clear, orderLink } = useCart();
  if (!lines.length) return <section className="wrap sec"><h1>Your cart is empty</h1><Link className="btn" href="/products">Browse products</Link></section>;
  return (
    <section className="wrap sec"><h1>Your cart</h1>
      {lines.map((l) => { const p = byId(l.id)!; return (
        <div className="line" key={l.id}>
          <div><b>{p.name}</b><br /><small>{inr(p.price)} per kg</small></div>
          <KgSelect value={l.kg} onChange={(k) => setKg(l.id, k)} />
          <b>{inr(p.price * l.kg)}</b>
          <button className="link" onClick={() => remove(l.id)}>Remove</button>
        </div>); })}
      <h2>Order summary: {inr(total)}</h2>
      <div className="row"><a className="btn gold" target="_blank" rel="noopener" href={orderLink()}>Order on WhatsApp</a>
        <button className="btn ghost" onClick={clear}>Clear cart</button></div>
    </section>
  );
}
