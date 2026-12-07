"use client";
import Link from "next/link";
import { useCart } from "@/lib/cart";
export default function Header() {
  const { count } = useCart();
  return (
    <header className="hdr"><div className="wrap bar">
      <Link href="/" className="logo">SLN <span>Dry Fruits &amp; Spices</span></Link>
      <nav>
        <Link href="/products">Shop</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link>
        <Link href="/cart" className="cartlink">Cart ({count})</Link>
      </nav>
    </div></header>
  );
}
