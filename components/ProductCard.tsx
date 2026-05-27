import Link from "next/link";
import { currency, type Product } from "@/lib/data";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card">
      <img className="product-image" src={product.image} alt="" />
      <div className="card-body stack">
        <div>
          <p className="eyebrow">{product.category}</p>
          <h3>{product.name}</h3>
          <p className="muted">{product.description}</p>
        </div>
        <div className="row" aria-label={`${product.rating} out of 5 rating`}>
          <span className="chip">Rating {product.rating}</span>
          <span className="chip">{product.stock} in stock</span>
        </div>
        <div className="row">
          <strong className="price">{currency(product.price)}</strong>
          <Link className="button secondary" href={`/products/${product.slug}`}>
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
