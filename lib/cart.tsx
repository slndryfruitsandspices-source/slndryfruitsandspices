"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { byId, priceFor, BRAND, inr, waLink } from "./products";

type Line = { id: number; weight: string; qty: number };
type Ctx = {
  lines: Line[]; count: number; total: number;
  add: (id: number, weight: string, qty?: number) => void;
  setQty: (id: number, weight: string, qty: number) => void;
  remove: (id: number, weight: string) => void;
  clear: () => void; orderLink: () => string;
};
const C = createContext<Ctx>(null as unknown as Ctx);
export const useCart = () => useContext(C);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  useEffect(() => { try { setLines(JSON.parse(localStorage.getItem("sln-cart") || "[]")); } catch {} }, []);
  const save = (l: Line[]) => { setLines(l); try { localStorage.setItem("sln-cart", JSON.stringify(l)); } catch {} };
  // Prices are always read from products.json, so edits to the JSON update the cart too.
  const valid = lines.filter((l) => byId(l.id));
  const total = valid.reduce((s, l) => s + priceFor(byId(l.id)!, l.weight) * l.qty, 0);
  const same = (l: Line, id: number, w: string) => l.id === id && l.weight === w;
  const ctx: Ctx = {
    lines: valid, total, count: valid.reduce((s, l) => s + l.qty, 0),
    add: (id, weight, qty = 1) => save(valid.some((l) => same(l, id, weight))
      ? valid.map((l) => (same(l, id, weight) ? { ...l, qty: l.qty + qty } : l)) : [...valid, { id, weight, qty }]),
    setQty: (id, w, qty) => save(valid.map((l) => (same(l, id, w) ? { ...l, qty: Math.max(1, qty) } : l))),
    remove: (id, w) => save(valid.filter((l) => !same(l, id, w))),
    clear: () => save([]),
    orderLink: () => waLink(
      `Hello ${BRAND},\n\nI would like to order:\n\n` +
      valid.map((l) => `${byId(l.id)!.name} (${l.weight}) x ${l.qty}`).join("\n") +
      `\n\nTotal Amount: ${inr(total)}\n\nPlease confirm availability.`),
  };
  return <C.Provider value={ctx}>{children}</C.Provider>;
}
