import Image from "next/image";
import Link from "next/link";
import { RouteHeader, RouteFooter } from "@/app/components/route-chrome";
import { images, productPath, products } from "@/lib/catalog";

export default function DesignersPage() {
  return (
    <div className="route-page-shell">
      <RouteHeader />
      <main className="route-content designers-page">
        <section className="page-hero">
          <span>Designers</span>
          <h1>The minds behind the looks</h1>
          <p>
            Explore our hand-picked designer edit. Each outfit is styled for wedding,
            reception and party moments.
          </p>
        </section>

        <section className="designers-grid">
          {[
            {
              name: "Mira Kapoor",
              specialty: "Bridal and party couture",
              image: images.bride,
              href: "/collections/womens-wear",
            },
            {
              name: "Arjun Mehta",
              specialty: "Formal menswear and reception looks",
              image: images.groom,
              href: "/collections/mens-wear",
            },
            {
              name: "Priya Sharma",
              specialty: "Sarees, lehengas and embellished outfits",
              image: images.party,
              href: "/collections/lehengas",
            },
          ].map((designer) => (
            <Link key={designer.name} href={designer.href} className="designer-card">
              <div className="designer-image">
                <Image
                  src={designer.image}
                  alt={designer.name}
                  width={900}
                  height={700}
                  className="fashion-image"
                />
              </div>
              <div className="designer-copy">
                <h2>{designer.name}</h2>
                <p>{designer.specialty}</p>
              </div>
            </Link>
          ))}
        </section>

        <section className="editorial-row designers-feature">
          <div className="feature-copy">
            <span>Featured Looks</span>
            <h2>Browse by outfit</h2>
            <p>Tap any look to see the full rental details.</p>
            <div className="mini-product-grid">
              {products.slice(0, 3).map((product) => (
                <article key={product.slug} className="product-card">
                  <Link href={productPath(product)}>
                    <div className="product-image-wrap">
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={280}
                        height={420}
                        className="fashion-image"
                      />
                    </div>
                  </Link>
                  <Link className="product-name-link" href={productPath(product)}>
                    {product.name}
                  </Link>
                  <span>{product.price}</span>
                </article>
              ))}
            </div>
          </div>
          <div className="feature-image">
            <Image src={images.editorial} alt="Designers showcase" width={900} height={900} className="fashion-image" />
          </div>
        </section>
      </main>
      <RouteFooter />
    </div>
  );
}
