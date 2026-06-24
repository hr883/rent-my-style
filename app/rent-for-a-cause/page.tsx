import Link from "next/link";
import { BadgeIndianRupee, HandHeart, Recycle } from "lucide-react";
import { RouteFooter, RouteHeader } from "@/app/components/route-chrome";

const causeSteps = [
  {
    title: "List your closet",
    copy: "Share occasion wear you are ready to lend and we handle quality checks.",
    href: "/account",
    Icon: Recycle,
  },
  {
    title: "Earn from rentals",
    copy: "Turn beautiful outfits into income without selling pieces you still love.",
    href: "/pages/why-rent-for-a-cause",
    Icon: BadgeIndianRupee,
  },
  {
    title: "Support causes",
    copy: "Choose a partner cause and put part of each rental toward something useful.",
    href: "/blog/circular-fashion-rentals",
    Icon: HandHeart,
  },
];

export default function RentForACausePage() {
  return (
    <div className="route-page-shell">
      <RouteHeader />
      <main className="route-content rent-for-a-cause-page">
        <section className="page-hero cause-hero">
          <span>Rent for a cause</span>
          <h1>List your closet, earn and support others</h1>
          <p>Share beautiful pieces and help turn your wardrobe into a circular fashion library.</p>
          <div className="hero-link-row">
            <Link href="/account" className="dark-cta">
              Start listing
            </Link>
            <Link href="/pages/faqs" className="outline-dark">
              Read FAQs
            </Link>
          </div>
        </section>

        <section className="cause-step-grid">
          {causeSteps.map(({ title, copy, href, Icon }) => (
            <Link href={href} className="cause-step-card" key={title}>
              <Icon size={26} aria-hidden="true" />
              <h2>{title}</h2>
              <p>{copy}</p>
            </Link>
          ))}
        </section>
      </main>
      <RouteFooter />
    </div>
  );
}
