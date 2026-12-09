import { Product, inr, discountOf, salePrice } from "@/lib/products";
export default function PriceTag({ p }: { p: Product }) {
  const d = discountOf(p);
  return d > 0 ? (
    <span className="pt"><s>{inr(p.price)}</s> <b>{inr(salePrice(p))}</b> <small>per kg</small> <em>{d}% off</em></span>
  ) : (
    <span className="pt"><b>{inr(p.price)}</b> <small>per kg</small></span>
  );
}
