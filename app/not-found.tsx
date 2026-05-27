import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page">
      <section className="panel stack">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p className="muted">The page you requested does not exist.</p>
        <Link className="button" href="/">
          Back home
        </Link>
      </section>
    </div>
  );
}
