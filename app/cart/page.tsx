"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { byId, inr, kgLabel, waLink, BRAND, salePrice } from "@/lib/products";
import PriceTag from "@/components/PriceTag";
import KgSelect from "@/components/KgSelect";
export default function Cart() {
  const { lines, total, mrp, saved, setKg, remove, clear } = useCart();
  const [f, setF] = useState({ name: "", phone: "", address: "", notes: "" });
  if (!lines.length) return <section className="wrap sec"><h1>Your cart is empty</h1><Link className="btn" href="/products">Browse products</Link></section>;
  const ready = f.name.trim() && f.phone.trim() && f.address.trim();
  const message =
    `Hello ${BRAND},\n\nI would like to order:\n\n` +
    lines.map((l) => `${byId(l.id)!.name} - ${kgLabel(l.kg)}`).join("\n") +
    `\n\nTotal: ${inr(mrp)}\nDiscount: -${inr(saved)}\nAmount to pay: ${inr(total)}\n\nName: ${f.name}\nPhone: ${f.phone}\nDelivery address: ${f.address}` +
    (f.notes.trim() ? `\nNotes: ${f.notes}` : "") +
    `\n\nPlease confirm availability.`;
  return (
    <section className="wrap sec"><h1>Your cart</h1>
      {lines.map((l) => { const p = byId(l.id)!; return (
        <div className="line" key={l.id}>
          <div><b>{p.name}</b><br /><small><PriceTag p={p} /></small></div>
          <KgSelect value={l.kg} onChange={(k) => setKg(l.id, k)} />
          <b>{inr(salePrice(p) * l.kg)}</b>
          <button className="link" onClick={() => remove(l.id)}>Remove</button>
        </div>); })}
      <h2>Order summary</h2>
      <dl className="sum">
        <div><dt>Total</dt><dd>{inr(mrp)}</dd></div>
        <div><dt>Discount</dt><dd>-{inr(saved)}</dd></div>
        <div className="pay"><dt>Amount to pay</dt><dd>{inr(total)}</dd></div>
      </dl>
      <h2>Delivery details</h2>
      <form className="deliver" onSubmit={(e) => e.preventDefault()}>
        <input required placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <input required type="tel" placeholder="Phone number" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
        <textarea required rows={3} placeholder="Full delivery address with pincode" value={f.address} onChange={(e) => setF({ ...f, address: e.target.value })} />
        <textarea rows={2} placeholder="Notes (optional)" value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} />
      </form>
      <p className="paynote"><b>How payment works:</b> After you order on WhatsApp, we confirm availability and send you a payment QR code in the chat. Once your payment is done, we start delivery.</p>
      {!ready && <p role="status">Fill in your name, phone number and address to place the order.</p>}
      <div className="row">
        {ready
          ? <a className="btn gold" target="_blank" rel="noopener" href={waLink(message)}>Order on WhatsApp</a>
          : <button className="btn gold" disabled style={{ opacity: 0.5, cursor: "not-allowed" }}>Order on WhatsApp</button>}
        <button className="btn ghost" onClick={clear}>Clear cart</button></div>
    </section>
  );
}
