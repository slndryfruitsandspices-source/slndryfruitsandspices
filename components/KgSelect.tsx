"use client";
import { KG_CHOICES } from "@/lib/products";
export default function KgSelect({ value, onChange }: { value: number; onChange: (k: number) => void }) {
  return (
    <label className="kg">
      <select aria-label="Weight in kilograms" value={value} onChange={(e) => onChange(Number(e.target.value))}>
        {KG_CHOICES.map((k) => <option key={k} value={k}>{k}</option>)}
      </select> kg
    </label>
  );
}
