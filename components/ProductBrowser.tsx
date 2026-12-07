"use client";
import { useMemo, useState } from "react";
import { Product, categories } from "@/lib/products";
import ProductCard from "./ProductCard";
export default function ProductBrowser({ items }: { items: Product[] }) {
  const [q, setQ] = useState(""); const [cat, setCat] = useState("All"); const [sort, setSort] = useState("best");
  const list = useMemo(() => {
    const r = items.filter((p) => (cat === "All" || p.category === cat) && p.name.toLowerCase().includes(q.toLowerCase()));
    const s: Record<string, (a: Product, b: Product) => number> = {
      low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price,
      az: (a, b) => a.name.localeCompare(b.name), best: (a, b) => Number(!!b.bestSeller) - Number(!!a.bestSeller) };
    return [...r].sort(s[sort]);
  }, [items, q, cat, sort]);
  return (
    <>
      <div className="filters">
        <input type="search" placeholder="Search products" aria-label="Search products" value={q} onChange={(e) => setQ(e.target.value)} />
        <select aria-label="Category" value={cat} onChange={(e) => setCat(e.target.value)}>
          <option>All</option>{categories.map((c) => <option key={c}>{c}</option>)}</select>
        <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="best">Best sellers</option><option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option><option value="az">Name: A to Z</option></select>
      </div>
      {list.length ? <div className="grid">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        : <p>No products match “{q}”. Try a different word or category.</p>}
    </>
  );
}
