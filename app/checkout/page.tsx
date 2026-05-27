import { PageHero } from "@/components/PageHero";
import { RazorpayCheckout } from "@/components/RazorpayCheckout";

export default function CheckoutPage() {
  return (
    <div className="page">
      <PageHero eyebrow="Checkout" title="Secure checkout">
        <p>Collect delivery, payment, and coupon information with accessible form controls.</p>
      </PageHero>
      <form className="grid two" aria-label="Checkout form">
        <section className="panel stack">
          <h2>Delivery details</h2>
          <label className="field">
            <span>Full name</span>
            <input name="name" autoComplete="name" required />
          </label>
          <label className="field">
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label className="field">
            <span>Address</span>
            <textarea name="address" autoComplete="street-address" required />
          </label>
        </section>
        <section className="panel stack">
          <h2>Payment options</h2>
          <label className="field">
            <span>Payment method</span>
            <select name="payment" defaultValue="razorpay">
              <option value="razorpay">Razorpay</option>
              <option value="cod">Cash on delivery</option>
            </select>
          </label>
          <label className="field">
            <span>Coupon code</span>
            <input name="coupon" placeholder="WELCOME10" />
          </label>
        </section>
      </form>
      <section className="section">
        <RazorpayCheckout />
      </section>
    </div>
  );
}
