import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShopPilot Commerce",
  description: "Mobile-first ecommerce platform built with Next.js, Express, PostgreSQL, and Prisma.",
};

const navItems = [
  ["Home", "/"],
  ["Products", "/products"],
  ["Cart", "/cart"],
  ["Wishlist", "/wishlist"],
  ["Orders", "/orders"],
  ["Profile", "/profile"],
  ["Admin", "/admin"],
  ["Contact", "/contact"],
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <Link className="brand" href="/" aria-label="ShopPilot home">
            <span aria-hidden="true">SP</span>
            <strong>ShopPilot</strong>
          </Link>
          <nav aria-label="Primary navigation">
            {navItems.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <Link className="header-action" href="/login">
            Login
          </Link>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div>
            <strong>ShopPilot Commerce</strong>
            <p>Accessible, responsive ecommerce storefront and admin starter.</p>
          </div>
          <div className="footer-links">
            <Link href="/faq">FAQ</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms & Conditions</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
