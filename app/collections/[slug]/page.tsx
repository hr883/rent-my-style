import Image from "next/image";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { RouteFooter, RouteHeader } from "@/app/components/route-chrome";
import {
  collections,
  getCollection,
  getCollectionProducts,
  makeCollectionFallback,
  productPath,
  type Product,
} from "@/lib/catalog";

type CollectionSearchParams = {
  size?: string | string[];
  occasion?: string | string[];
  duration?: string | string[];
  sort?: string | string[];
};

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<CollectionSearchParams>;
};

const one = (value?: string | string[]) =>
  Array.isArray(value) ? value[0] ?? "" : value ?? "";

const priceNumber = (price: string) =>
  Number(price.replace(/[^\d]/g, "")) || 0;

const filterHref = (slug: string, key: string, value: string) =>
  `/collections/${slug}?${new URLSearchParams({ [key]: value }).toString()}`;

function FilterGroup({
  title,
  values,
  active,
  queryKey,
  slug,
}: {
  title: string;
  values: string[];
  active: string;
  queryKey: string;
  slug: string;
}) {
  return (
    <div className="filter-group">
      <h3>{title}</h3>
      <div className="filter-options">
        {values.map((value) => (
          <Link
            key={value}
            href={filterHref(slug, queryKey, value)}
            className={`filter-chip ${active === value ? "is-active" : ""}`}
          >
            {value}
          </Link>
        ))}
      </div>
    </div>
  );
}

function ProductTile({ product }: { product: Product }) {
  return (
    <article className="collection-product-card">
      <Link href={productPath(product)} className="collection-product-image">
        <Image
          src={product.image}
          alt={product.name}
          width={620}
          height={820}
          className="fashion-image"
        />
        <span>{product.tag}</span>
      </Link>
      <div className="collection-product-copy">
        <Link className="product-link" href={productPath(product)}>
          <h3>{product.name}</h3>
        </Link>
        <strong>{product.price}</strong>
        <p>{product.summary}</p>
        <div className="listing-card-actions">
          <Link className="dark-cta small" href={productPath(product)}>
            View product
          </Link>
          <Link className="outline-dark small" href={`/cart?item=${product.slug}`}>
            Add to cart
          </Link>
        </div>
      </div>
    </article>
  );
}

export function generateStaticParams() {
  return collections.map((collection) => ({
    slug: collection.slug,
  }));
}

export default async function CollectionPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const query = await searchParams;
  const collection = getCollection(slug) ?? makeCollectionFallback(slug);

  const selectedSize = one(query.size);
  const selectedOccasion = one(query.occasion);
  const selectedDuration = one(query.duration);
  const selectedSort = one(query.sort);

  let products = getCollectionProducts(collection).filter((product) => {
    const sizeMatch = !selectedSize || product.sizes.includes(selectedSize);
    const durationMatch = !selectedDuration || product.durations.includes(selectedDuration);
    const occasionMatch =
      !selectedOccasion || product.categories.includes(selectedOccasion.toLowerCase().replace(/\s+/g, "-"));

    return sizeMatch && durationMatch && occasionMatch;
  });

  if (selectedSort === "price-low") {
    products = [...products].sort((a, b) => priceNumber(a.price) - priceNumber(b.price));
  }

  if (selectedSort === "price-high") {
    products = [...products].sort((a, b) => priceNumber(b.price) - priceNumber(a.price));
  }

  if (!products.length) {
    products = getCollectionProducts(collection);
  }

  return (
    <div className="route-page-shell">
      <RouteHeader />
      <main className="route-content collection-page">
        <section className="collection-hero">
          <div className="collection-hero-copy">
            <span>{collection.subtitle}</span>
            <h1>{collection.title}</h1>
            <p>{collection.description}</p>
          </div>
          <div className="collection-hero-image">
            <Image
              src={collection.image}
              alt={collection.title}
              width={1300}
              height={900}
              priority
              className="fashion-image"
            />
          </div>
        </section>

        <section className="collection-shop">
          <aside className="filter-panel" aria-label={`${collection.title} filters`}>
            <div className="filter-head">
              <SlidersHorizontal size={18} aria-hidden="true" />
              <h2>Filters</h2>
              <Link href={`/collections/${collection.slug}`}>Clear</Link>
            </div>
            <FilterGroup
              title="Size"
              values={["XS", "S", "M", "L", "XL", "Free size"]}
              active={selectedSize}
              queryKey="size"
              slug={collection.slug}
            />
            <FilterGroup
              title="Occasion"
              values={["Wedding", "Engagement", "Mehendi", "Sangeet", "Reception"]}
              active={selectedOccasion}
              queryKey="occasion"
              slug={collection.slug}
            />
            <FilterGroup
              title="Rental Duration"
              values={["3 days", "4 days", "7 days"]}
              active={selectedDuration}
              queryKey="duration"
              slug={collection.slug}
            />
          </aside>

          <div className="collection-products">
            <div className="listing-toolbar">
              <div>
                <span>{products.length} styles</span>
                <h2>{collection.title} rentals</h2>
              </div>
              <div className="sort-links" aria-label="Sort products">
                <Link
                  href={filterHref(collection.slug, "sort", "price-low")}
                  className={selectedSort === "price-low" ? "is-active" : ""}
                >
                  Price low
                </Link>
                <Link
                  href={filterHref(collection.slug, "sort", "price-high")}
                  className={selectedSort === "price-high" ? "is-active" : ""}
                >
                  Price high
                </Link>
              </div>
            </div>
            <div className="collection-grid">
              {products.map((product) => (
                <ProductTile key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <RouteFooter />
    </div>
  );
}
