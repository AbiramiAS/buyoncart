import { PageHero } from "@/components/PageHero";
import { currency, products } from "@/lib/data";

export default function AdminPage() {
  const revenue = 10997;
  const lowStock = products.filter((product) => product.stock <= 10).length;

  return (
    <div className="page">
      <PageHero eyebrow="Admin dashboard" title="Run the store">
        <p>Manage catalog, inventory, coupons, orders, reviews, and customer notifications.</p>
      </PageHero>

      <section className="grid four section" aria-label="Admin metrics">
        <div className="panel">
          <p className="muted">Revenue</p>
          <h2>{currency(revenue)}</h2>
        </div>
        <div className="panel">
          <p className="muted">Orders</p>
          <h2>42</h2>
        </div>
        <div className="panel">
          <p className="muted">Low stock</p>
          <h2>{lowStock}</h2>
        </div>
        <div className="panel">
          <p className="muted">Coupons</p>
          <h2>6</h2>
        </div>
      </section>

      <section className="grid two">
        <form className="panel stack">
          <h2>Inventory management</h2>
          <label className="field">
            <span>Product name</span>
            <input />
          </label>
          <label className="field">
            <span>Price</span>
            <input type="number" min="0" />
          </label>
          <label className="field">
            <span>Stock</span>
            <input type="number" min="0" />
          </label>
          <button className="button" type="button">
            Save product
          </button>
        </form>
        <div className="table-wrap">
          <table>
            <caption className="muted">Current inventory</caption>
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>{currency(product.price)}</td>
                  <td>{product.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
