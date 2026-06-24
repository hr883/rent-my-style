import Image from "next/image";
import Link from "next/link";
import { CalendarDays, PackageCheck, Sparkles, Truck } from "lucide-react";
import { notFound } from "next/navigation";
import { RouteFooter, RouteHeader } from "@/app/components/route-chrome";
import { getProduct, productPath, products, type Product } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

function DetailProductCard({ product }: { product: Product }) {
  return (
    <Link href={productPath(product)} className="related-card">
      <div className="related-image">
        <Image src={product.image} alt={product.name} width={440} height={620} className="fashion-image" />
      </div>
      <strong>{product.name}</strong>
      <span>{product.price}</span>
    </Link>
  );
}

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return notFound();

  const related = products
    .filter((candidate) => candidate.slug !== product.slug)
    .filter((candidate) => candidate.categories.some((category) => product.categories.includes(category)))
    .slice(0, 3);

  return (
    <div className="route-page-shell">
      <RouteHeader />
      <main className="route-content product-page">
        <section className="product-detail-hero">
          <div className="product-detail-image">
            <Image
              src={product.image}
              alt={product.name}
              width={1200}
              height={1400}
              priority
              className="fashion-image"
            />
          </div>
          <div className="product-detail-copy">
            <span>{product.tag}</span>
            <h1>{product.name}</h1>
            <strong className="product-price">{product.price}</strong>
            <p>{product.summary}</p>
            <p>{product.description}</p>

            <div className="detail-control">
              <h2>Select size</h2>
              <div className="detail-options">
                {product.sizes.map((size) => (
                  <span key={size}>{size}</span>
                ))}
              </div>
            </div>

            <div className="detail-control">
              <h2>Rental duration</h2>
              <div className="detail-options">
                {product.durations.map((duration) => (
                  <span key={duration}>{duration}</span>
                ))}
              </div>
            </div>

            <div className="product-actions">
              <Link href={`/cart?item=${product.slug}`} className="dark-cta">
                Add to cart
              </Link>
              <Link href="/collections/new-arrivals" className="outline-dark">
                Continue browsing
              </Link>
            </div>

            <div className="service-strip">
              <span>
                <CalendarDays size={17} aria-hidden="true" />
                Pick event date
              </span>
              <span>
                <Truck size={17} aria-hidden="true" />
                Doorstep delivery
              </span>
              <span>
                <PackageCheck size={17} aria-hidden="true" />
                Return pickup
              </span>
              <span>
                <Sparkles size={17} aria-hidden="true" />
                Cleaned before dispatch
              </span>
            </div>

            <div className="product-categories">
              <h2>Categories</h2>
              <div className="category-chips">
                {product.categories.map((category) => (
                  <Link key={category} href={`/collections/${category}`} className="category-chip">
                    {category.replace(/-/g, " ")}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="product-details-list">
          <h2>Product details</h2>
          <ul>
            {product.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </section>

        <section className="related-section">
          <div className="section-heading">
            <span>Styled with this</span>
            <h2>Similar rental picks</h2>
          </div>
          <div className="related-grid">
            {related.map((item) => (
              <DetailProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      </main>
      <RouteFooter />
    </div>
  );
}
