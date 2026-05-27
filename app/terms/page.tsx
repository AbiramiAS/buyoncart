import { PageHero } from "@/components/PageHero";

export default function TermsPage() {
  return (
    <div className="page">
      <PageHero eyebrow="Terms & Conditions" title="Store terms">
        <p>These terms outline shopping, account, payment, order, review, and return expectations.</p>
      </PageHero>
      <section className="panel stack">
        <h2>Orders and payments</h2>
        <p>Orders are confirmed after successful payment authorization or cash-on-delivery acceptance.</p>
        <h2>Inventory</h2>
        <p>Stock levels may change during checkout. If an item becomes unavailable, the order can be adjusted or refunded.</p>
        <h2>Reviews</h2>
        <p>Reviews should be honest, relevant, and free of abusive or misleading content.</p>
        <h2>Coupons</h2>
        <p>Coupons may have limits, expiry dates, or minimum order values configured by the store administrator.</p>
      </section>
    </div>
  );
}
