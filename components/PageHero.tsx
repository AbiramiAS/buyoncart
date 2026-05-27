export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="section">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <div className="muted">{children}</div>
    </section>
  );
}
