import { PageHero } from "@/components/PageHero";

export default function ProfilePage() {
  return (
    <div className="page">
      <PageHero eyebrow="Profile" title="Manage your details">
        <p>Profile settings, saved addresses, notification preferences, and account security live here.</p>
      </PageHero>
      <form className="grid two">
        <section className="panel stack">
          <h2>Personal information</h2>
          <label className="field">
            <span>Name</span>
            <input defaultValue="Aditi Sharma" />
          </label>
          <label className="field">
            <span>Email</span>
            <input type="email" defaultValue="aditi@example.com" />
          </label>
          <label className="field">
            <span>Phone</span>
            <input type="tel" defaultValue="+91 98765 43210" />
          </label>
        </section>
        <section className="panel stack">
          <h2>Preferences</h2>
          <label>
            <input type="checkbox" defaultChecked /> Email order updates
          </label>
          <label>
            <input type="checkbox" defaultChecked /> Wishlist price alerts
          </label>
          <button className="button" type="button">
            Save profile
          </button>
        </section>
      </form>
    </div>
  );
}
