import { PageHero } from "@/components/PageHero";

export default function ContactPage() {
  return (
    <div className="page">
      <PageHero eyebrow="Contact us" title="We are here to help">
        <p>Support requests, returns, shipment questions, and business enquiries can start here.</p>
      </PageHero>
      <section className="grid two">
        <form className="panel stack">
          <h2>Send a message</h2>
          <label className="field">
            <span>Name</span>
            <input name="name" autoComplete="name" required />
          </label>
          <label className="field">
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label className="field">
            <span>Message</span>
            <textarea name="message" required />
          </label>
          <button className="button" type="button">
            Send message
          </button>
        </form>
        <aside className="panel stack">
          <h2>Support</h2>
          <p>Email: support@shoppilot.example</p>
          <p>Hours: Monday to Saturday, 9 AM to 6 PM</p>
          <p className="muted">Average response time is under one business day.</p>
        </aside>
      </section>
    </div>
  );
}
