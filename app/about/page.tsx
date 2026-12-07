import type { Metadata } from "next";
export const metadata: Metadata = { title: "About us" };
export default function About() {
  return <section className="wrap sec prose"><h1>About SLN Dry Fruits &amp; Spices</h1>
    <p>We sell dry fruits, nuts, seeds, dates, whole and ground spices, masalas and gift boxes. Replace this text with your own story: when you started, where you source from, and how you pack.</p>
    <p>Every order is weighed and packed fresh, and confirmed with you personally on WhatsApp.</p></section>;
}
