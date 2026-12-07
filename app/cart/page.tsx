"use client";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { byId, priceFor, inr } from "@/lib/products";
export default function Cart() {
  const { lines, total, setQty, remove, clear, orderLink } = useCart();
  if (!lines.length) return <section className="wrap sec"><h1>Your cart is empty</h1><Link className="btn" href="/products">Browse products</Link></section>;
  return (
    <section className="wrap sec"><h1>Your cart</h1>
      {lines.map((l) => { const p = byId(l.id)!; return (
        <div className="line" key={l.id + l.weight}>
          <div><b>{p.name}</b><br /><small>{l.weight} · {inr(priceFor(p, l.weight))} each</small></div>
          <div className="qty"><button aria-label="Decrease" onClick={() => setQty(l.id, l.weight, l.qty - 1)}>−</button>
            <span>{l.qty}</span><button aria-label="Increase" onClick={() => setQty(l.id, l.weight, l.qty + 1)}>+</button></div>
          <b>{inr(priceFor(p, l.weight) * l.qty)}</b>
          <button className="link" onClick={() => remove(l.id, l.weight)}>Remove</button>
        </div>); })}
      <h2>Order summary: {inr(total)}</h2>
      <div className="row"><a className="btn gold" target="_blank" rel="noopener" href={orderLink()}>Order on WhatsApp</a>
        <button className="btn ghost" onClick={clear}>Clear cart</button></div>
    </section>
  );
}
