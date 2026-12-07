import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import Header from "@/components/Header";
import { BRAND } from "@/lib/products";
export const metadata: Metadata = {
  title: { default: `${BRAND} | Premium Dry Fruits, Nuts, Dates & Spices`, template: `%s | ${BRAND}` },
  description: "Fresh almonds, cashews, pistachios, dates, seeds, spices, masalas and premium gift boxes. Order on WhatsApp.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body><CartProvider><Header /><main>{children}</main>
      <footer><div className="wrap">© {new Date().getFullYear()} {BRAND}. Fresh, natural and premium quality.</div></footer>
    </CartProvider></body></html>
  );
}
