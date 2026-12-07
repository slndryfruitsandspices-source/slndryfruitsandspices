"use client";
import { useState } from "react";
import { asset } from "@/lib/products";
export default function ProductImage({ src, name }: { src: string; name: string }) {
  const [bad, setBad] = useState(false);
  return bad ? <div className="ph" aria-label={name}>{name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</div>
    : <img src={asset(src)} alt={name} loading="lazy" onError={() => setBad(true)} />;
}
