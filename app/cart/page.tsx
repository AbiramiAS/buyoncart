import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { currency, products } from "@/lib/data";

const cartItems = products.slice(0, 2).map((product, index) => ({
  product,
  quantity: index + 1,
}));

export default function CartPage() {
  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="page">
      <PageHero eyebrow="Cart" title="Review your cart">
        <p>Cart quantities, saved items, coupon discounts, and checkout handoff are ready for API integration.</p>
      </PageHero>
      <section className="grid two">
        <div className="stack">
          {cartItems.map(({ product, quantity }) => (
            <article className="panel row" key={product.id}>
              <img className="product-image" src={product.image} alt="" style={{ maxWidth: 120 }} />
              <div>
                <h2>{product.name}</h2>
                <p className="muted">Quantity: {quantity}</p>
                <strong className="price">{currency(product.price * quantity)}</strong>
              </div>
            </article>
          ))}
        </div>
        <aside className="panel">
          <h2>Order summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <strong>{currency(subtotal)}</strong>
          </div>
          <div className="summary-row">
            <span>Estimated shipping</span>
            <strong>Free</strong>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <strong>{currency(subtotal)}</strong>
          </div>
          <Link className="button" href="/checkout">
            Continue to checkout
          </Link>
        </aside>
      </section>
    </div>
  );
}
