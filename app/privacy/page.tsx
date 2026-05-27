import { PageHero } from "@/components/PageHero";

export default function PrivacyPage() {
  return (
    <div className="page">
      <PageHero eyebrow="Privacy policy" title="Your data matters">
        <p>This starter is structured for transparent account, order, payment, and communication data handling.</p>
      </PageHero>
      <section className="panel stack">
        <h2>What we collect</h2>
        <p>Account details, delivery addresses, order history, wishlist activity, reviews, and support messages.</p>
        <h2>How we use data</h2>
        <p>To process orders, manage inventory, improve product discovery, send notifications, and provide support.</p>
        <h2>Your controls</h2>
        <p>You can update profile information, notification preferences, and request deletion of account data.</p>
      </section>
    </div>
  );
}
