import Link from "next/link";
import { Heart, Package, Ruler } from "lucide-react";
import { RouteFooter, RouteHeader } from "@/app/components/route-chrome";

const accountTiles = [
  {
    title: "My rentals",
    copy: "Track active reservations, delivery windows and return pickups.",
    href: "/cart",
    Icon: Package,
  },
  {
    title: "Measurements",
    copy: "Save sizing notes for faster styling calls and better fit checks.",
    href: "/collections/new-arrivals",
    Icon: Ruler,
  },
  {
    title: "Wishlist",
    copy: "Keep favorite lehengas, gowns and sherwanis ready for later.",
    href: "/collections/top-rated",
    Icon: Heart,
  },
];

export default function AccountPage() {
  return (
    <div className="route-page-shell">
      <RouteHeader />
      <main className="route-content account-page">
        <section className="page-hero">
          <span>Account</span>
          <h1>My Account</h1>
          <p>Sign in to manage your rentals, saved measurements and delivery preferences.</p>
        </section>

        <section className="account-layout">
          <div className="account-panel-card">
            <h2>Sign in for the demo</h2>
            <p>Use this page as the starting point for orders, saved looks and closet listings.</p>
            <div className="demo-form">
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" placeholder="you@example.com" />
              <Link href="/collections/new-arrivals" className="dark-cta full">
                Continue
              </Link>
            </div>
          </div>

          <div className="account-tile-grid">
            {accountTiles.map(({ title, copy, href, Icon }) => (
              <Link href={href} className="account-tile" key={title}>
                <Icon size={22} aria-hidden="true" />
                <h2>{title}</h2>
                <p>{copy}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <RouteFooter />
    </div>
  );
}
