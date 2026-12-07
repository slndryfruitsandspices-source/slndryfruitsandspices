"use client";
import { useState } from "react";
import { waLink, WA } from "@/lib/products";
export default function Contact() {
  const [f, setF] = useState({ name: "", phone: "", msg: "" });
  return (
    <section className="wrap sec detail"><div>
      <h1>Contact</h1>
      <p><b>Phone:</b> +91 99999 99999 (replace)</p>
      <p><b>WhatsApp:</b> <a href={waLink("Hello SLN Dry Fruits & Spices")}>{WA || "Set NEXT_PUBLIC_WHATSAPP_NUMBER"}</a></p>
      <p><b>Address:</b> Your shop address, Telangana (replace)</p>
      <div className="map">Google Map placeholder: paste your embed iframe here</div></div>
      <form onSubmit={(e) => { e.preventDefault(); window.open(waLink(`Hello, I am ${f.name} (${f.phone}).\n${f.msg}`), "_blank"); }}>
        <h2>Send us a message</h2>
        <input required placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <input required placeholder="Phone number" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
        <textarea required rows={4} placeholder="Message" value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} />
        <button className="btn">Send on WhatsApp</button>
      </form>
    </section>
  );
}
