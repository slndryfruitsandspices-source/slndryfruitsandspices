"use client";
import { useState } from "react";
import { asset } from "@/lib/products";
export default function ProductImage({ src, name }: { src: string; name: string }) {
  const [bad, setBad] = useState(false);
  return bad ? <div className="ph" aria-label={name}><span>{name}</span></div>
    : <img src={asset(src)} alt={name} loading="lazy" onError={() => setBad(true)} />;
}
