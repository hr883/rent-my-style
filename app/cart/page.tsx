import Image from "next/image";
import Link from "next/link";
import { RouteFooter, RouteHeader } from "@/app/components/route-chrome";
import { getProduct, productPath } from "@/lib/catalog";

type Props = {
  searchParams: Promise<{ item?: string | string[] }>;
};

const firstValue = (value?: string | string[]) =>
  Array.isArray(value) ? value[0] ?? "" : value ?? "";

export default async function CartPage({ searchParams }: Props) {
  const itemSlug = firstValue((await searchParams).item);
  const product = itemSlug ? getProduct(itemSlug) : undefined;

  return (
    <div className="route-page-shell">
      <RouteHeader />
      <main className="route-content cart-page">
        <section className="page-hero">
          <span>Your cart</span>
          <h1>Checkout</h1>
          <p>Review the outfits you want to rent and place your reservation.</p>
        </section>

        {product ? (
          <section className="cart-layout">
            <div className="cart-line-card">
              <Link href={productPath(product)} className="cart-line-image">
                <Image src={product.image} alt={product.name} width={420} height={560} className="fashion-image" />
              </Link>
              <div className="cart-line-copy">
                <span>{product.tag}</span>
                <h2>{product.name}</h2>
                <strong>{product.price}</strong>
                <p>{product.summary}</p>
                <div className="cart-line-actions">
                  <Link href={productPath(product)} className="outline-dark small">
                    View product
                  </Link>
                  <Link href="/collections/new-arrivals" className="outline-dark small">
                    Add more
                  </Link>
                </div>
              </div>
            </div>
            <aside className="cart-summary">
              <h2>Order summary</h2>
              <div>
                <span>Rental item</span>
                <strong>{product.price}</strong>
              </div>
              <div>
                <span>Cleaning</span>
                <strong>Included</strong>
              </div>
              <div>
                <span>Pickup</span>
                <strong>Included</strong>
              </div>
              <Link href="/account" className="dark-cta full">
                Continue to sign in
              </Link>
            </aside>
          </section>
        ) : (
          <section className="empty-route">
            <h2>Your demo cart is empty</h2>
            <p>Open any collection, choose a look, and add it to the cart to see this page update.</p>
            <Link href="/collections/new-arrivals" className="dark-cta">
              Browse new arrivals
            </Link>
          </section>
        )}
      </main>
      <RouteFooter />
    </div>
  );
}
