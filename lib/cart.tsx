"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { byId, BRAND, inr, waLink, kgLabel, salePrice } from "./products";

type Line = { id: number; kg: number };
type Ctx = {
  lines: Line[]; count: number; total: number; mrp: number; saved: number;
  add: (id: number, kg: number) => void;
  setKg: (id: number, kg: number) => void;
  remove: (id: number) => void;
  clear: () => void; orderLink: () => string;
};
const C = createContext<Ctx>(null as unknown as Ctx);
export const useCart = () => useContext(C);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  useEffect(() => { try { setLines(JSON.parse(localStorage.getItem("sln-cart-kg") || "[]")); } catch {} }, []);
  const save = (l: Line[]) => { setLines(l); try { localStorage.setItem("sln-cart-kg", JSON.stringify(l)); } catch {} };
  const valid = lines.filter((l) => byId(l.id));
  const total = valid.reduce((s, l) => s + salePrice(byId(l.id)!) * l.kg, 0);
  const mrp = valid.reduce((s, l) => s + byId(l.id)!.price * l.kg, 0);
  const saved = mrp - total;
  const ctx: Ctx = {
    lines: valid, total, mrp, saved, count: valid.length,
    add: (id, kg) => save(valid.some((l) => l.id === id)
      ? valid.map((l) => (l.id === id ? { ...l, kg: l.kg + kg } : l)) : [...valid, { id, kg }]),
    setKg: (id, kg) => save(valid.map((l) => (l.id === id ? { ...l, kg } : l))),
    remove: (id) => save(valid.filter((l) => l.id !== id)),
    clear: () => save([]),
    orderLink: () => waLink(
      `Hello ${BRAND},\n\nI would like to order:\n\n` +
      valid.map((l) => `${byId(l.id)!.name} - ${kgLabel(l.kg)}`).join("\n") +
      `\n\nTotal: ${inr(mrp)}\nDiscount: -${inr(saved)}\nAmount to pay: ${inr(total)}\n\nPlease confirm availability.`),
  };
  return <C.Provider value={ctx}>{children}</C.Provider>;
}
