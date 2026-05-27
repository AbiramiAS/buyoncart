import Link from "next/link";
import { notFound } from "next/navigation";
import { currency, getProduct, products } from "@/lib/data";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="page">
      <section className="grid two section">
        <img className="product-image card" src={product.image} alt="" />
        <div className="panel stack">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="muted">{product.description}</p>
          <div className="row">
            <strong className="price">{currency(product.price)}</strong>
            <span className="chip">Rating {product.rating}</span>
            <span className="chip">{product.stock} in stock</span>
          </div>
          <div className="row">
            <Link className="button" href="/cart">
              Add to cart
            </Link>
            <Link className="button secondary" href="/wishlist">
              Save to wishlist
            </Link>
          </div>
        </div>
      </section>

      <section className="grid two section">
        <div className="panel">
          <h2>Reviews</h2>
          <p className="muted">Customers rate this product highly for quality, value, and everyday usefulness.</p>
        </div>
        <form className="panel stack">
          <h2>Write a review</h2>
          <label className="field">
            <span>Rating</span>
            <select defaultValue="5">
              <option>5</option>
              <option>4</option>
              <option>3</option>
              <option>2</option>
              <option>1</option>
            </select>
          </label>
          <label className="field">
            <span>Review</span>
            <textarea placeholder="Share your experience" />
          </label>
          <button className="button" type="button">
            Submit review
          </button>
        </form>
      </section>
    </div>
  );
}
