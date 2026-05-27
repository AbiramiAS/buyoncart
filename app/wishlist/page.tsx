import { ProductCard } from "@/components/ProductCard";
import { PageHero } from "@/components/PageHero";
import { products } from "@/lib/data";

export default function WishlistPage() {
  return (
    <div className="page">
      <PageHero eyebrow="Wishlist" title="Saved products">
        <p>Customers can save products, monitor stock, and return to checkout when ready.</p>
      </PageHero>
      <section className="grid three">
        {products.slice(2, 5).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </div>
  );
}
