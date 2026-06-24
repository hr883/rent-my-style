import Link from "next/link";
import { RouteFooter, RouteHeader } from "@/app/components/route-chrome";
import { getInfoPage, infoPages, titleFromSlug } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return infoPages.map((page) => ({
    slug: page.slug,
  }));
}

export default async function InfoPage({ params }: Props) {
  const { slug } = await params;
  const page = getInfoPage(slug) ?? {
    title: titleFromSlug(slug),
    body: "This demo support page is ready to connect to your final store policy content.",
  };

  return (
    <div className="route-page-shell">
      <RouteHeader />
      <main className="route-content info-page">
        <section className="page-hero">
          <span>Rent My Style</span>
          <h1>{page.title}</h1>
          <p>{page.body}</p>
          <div className="hero-link-row">
            <Link href="/collections/new-arrivals" className="dark-cta">
              Browse rentals
            </Link>
            <Link href="/pages/contact-us" className="outline-dark">
              Contact support
            </Link>
          </div>
        </section>

        <section className="info-panel-grid">
          <article>
            <h2>Rental care</h2>
            <p>Every outfit is checked, cleaned and packed before dispatch.</p>
          </article>
          <article>
            <h2>Delivery</h2>
            <p>Plan your event date and return window before choosing a final rental.</p>
          </article>
          <article>
            <h2>Support</h2>
            <p>Styling, fit and pickup questions can all be routed through the account page.</p>
          </article>
        </section>
      </main>
      <RouteFooter />
    </div>
  );
}
