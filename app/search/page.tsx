import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { RouteFooter, RouteHeader } from "@/app/components/route-chrome";
import { getProductsByQuery, productPath, type Product } from "@/lib/catalog";

type Props = {
  searchParams: Promise<{ q?: string | string[] }>;
};

const firstValue = (value?: string | string[]) =>
  Array.isArray(value) ? value[0] ?? "" : value ?? "";

function ResultCard({ product }: { product: Product }) {
  return (
    <Link href={productPath(product)} className="search-result-card">
      <div className="search-result-image">
        <Image src={product.image} alt={product.name} width={420} height={560} className="fashion-image" />
      </div>
      <div>
        <span>{product.tag}</span>
        <h2>{product.name}</h2>
        <strong>{product.price}</strong>
        <p>{product.summary}</p>
      </div>
    </Link>
  );
}

export default async function SearchPage({ searchParams }: Props) {
  const query = firstValue((await searchParams).q);
  const results = getProductsByQuery(query);

  return (
    <div className="route-page-shell">
      <RouteHeader />
      <main className="route-content search-page">
        <section className="page-hero">
          <span>Search</span>
          <h1>Find your next rental</h1>
          <p>Search by outfit, category or event to discover more looks.</p>
          <form action="/search" className="route-search-form">
            <Search size={20} aria-hidden="true" />
            <input name="q" defaultValue={query} placeholder="Try anarkali, sherwani, cocktail..." />
            <button type="submit">Search</button>
          </form>
        </section>
        <section className="search-result-section">
          <div className="listing-toolbar">
            <div>
              <span>{results.length} results</span>
              <h2>{query ? `Results for ${query}` : "Popular rentals"}</h2>
            </div>
            <Link href="/collections/new-arrivals" className="outline-dark small">
              Browse new arrivals
            </Link>
          </div>
          <div className="search-result-grid">
            {results.map((product) => (
              <ResultCard key={product.slug} product={product} />
            ))}
          </div>
        </section>
      </main>
      <RouteFooter />
    </div>
  );
}
