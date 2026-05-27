import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="page">
      <section className="hero">
        <div>
          <p className="eyebrow">Complete ecommerce platform</p>
          <h1>ShopPilot Commerce</h1>
          <p className="muted">
            A clean, mobile-first storefront with product discovery, checkout flows, account pages, and an admin dashboard backed by a Prisma-ready data model.
          </p>
          <div className="row">
            <Link className="button" href="/products">
              Shop products
            </Link>
            <Link className="button secondary" href="/admin">
              View admin
            </Link>
          </div>
        </div>
        <div className="hero-media" role="img" aria-label="Modern retail shelves and shopping bags" />
      </section>

      <section className="section">
        <p className="eyebrow">Featured products</p>
        <h2>Ready for mobile shopping</h2>
        <div className="grid three">
          {products.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
