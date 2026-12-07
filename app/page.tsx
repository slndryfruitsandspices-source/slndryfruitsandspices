import Link from "next/link";
import { products, categories, waLink, BRAND } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
const reviews = [
  ["The Mamra almonds were fresh and the packing was spotless.", "Sample review, Hyderabad"],
  ["Our Diwali gift boxes arrived on time and everyone loved them.", "Sample review, Secunderabad"],
  ["Cardamom and biryani masala smell exactly like the ones from my childhood.", "Sample review, Warangal"]];
const Row = ({ title, list }: { title: string; list: typeof products }) => (
  <section className="wrap sec"><h2>{title}</h2><div className="grid">{list.slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}</div></section>
);
export default function Home() {
  const of = (c: string) => products.filter((p) => p.category === c);
  return (
    <>
      <section className="hero"><div className="wrap herogrid">
        <div>
          <h1>Premium dry fruits and spices, packed fresh.</h1>
          <p>Natural, hand-selected and weighed to order. Pick your items and send the order to us on WhatsApp.</p>
          <div className="row"><Link className="btn gold" href="/products">Shop now</Link>
            <a className="btn ghostl" target="_blank" rel="noopener" href={waLink(`Hello ${BRAND}, I have a question.`)}>Contact on WhatsApp</a></div>
        </div>
        <ul className="index" aria-label="Categories">
          {categories.map((c) => <li key={c}><span>{c}</span><span>{of(c).length}</span></li>)}
        </ul>
      </div></section>
      <Row title="Featured products" list={products.filter((p) => p.featured)} />
      <Row title="Dry fruits" list={[...of("Almonds"), ...of("Cashews"), ...of("Pistachios")]} />
      <Row title="Spices" list={of("Spices")} />
      <Row title="Seeds" list={of("Seeds")} />
      <Row title="Dates" list={of("Dates")} />
      <Row title="Best sellers" list={products.filter((p) => p.bestSeller)} />
      <section className="wrap sec"><h2>Why choose us</h2>
        <div className="three"><p><b>Fresh stock.</b> We buy in small batches so nothing sits on the shelf.</p>
          <p><b>Honest grading.</b> Cashews by W180, W240 and W320 grade; almonds by origin.</p>
          <p><b>Easy ordering.</b> Build your cart and confirm on WhatsApp. No payment online.</p></div></section>
      <section className="wrap sec"><h2>Customer reviews</h2>
        <div className="three">{reviews.map(([t, n]) => <blockquote key={n}>{t}<footer>{n}</footer></blockquote>)}</div></section>
      <section className="wrap sec"><h2>Contact</h2><p>Call or WhatsApp us, or visit the <Link href="/contact">contact page</Link>.</p></section>
    </>
  );
}
