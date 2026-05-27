import { PageHero } from "@/components/PageHero";
import { currency, orders } from "@/lib/data";

export default function OrdersPage() {
  return (
    <div className="page">
      <PageHero eyebrow="Orders" title="Track purchases">
        <p>Customers can review order status, dates, items, totals, and payment state.</p>
      </PageHero>
      <section className="stack">
        {orders.map((order) => (
          <article className="panel" key={order.id}>
            <div className="row">
              <h2>{order.id}</h2>
              <span className="chip">{order.status}</span>
            </div>
            <p className="muted">{order.date}</p>
            <p>{order.items}</p>
            <strong className="price">{currency(order.total)}</strong>
          </article>
        ))}
      </section>
    </div>
  );
}
