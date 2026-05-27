import { PageHero } from "@/components/PageHero";

const faqs = [
  ["How do I track my order?", "Open Orders from your account to see delivery status, payment status, and item details."],
  ["Can I use coupons?", "Yes. Active coupon codes can be applied during checkout before payment."],
  ["How do returns work?", "Return requests can be started from the order detail page after delivery."],
  ["Is payment secure?", "The checkout is designed to integrate with a PCI-compliant payment gateway."],
];

export default function FaqPage() {
  return (
    <div className="page">
      <PageHero eyebrow="FAQ" title="Common questions">
        <p>Quick answers for shopping, payments, delivery, returns, and account management.</p>
      </PageHero>
      <section className="stack">
        {faqs.map(([question, answer]) => (
          <details className="panel" key={question}>
            <summary>
              <strong>{question}</strong>
            </summary>
            <p className="muted">{answer}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
