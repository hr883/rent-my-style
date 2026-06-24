import Image from "next/image";
import Link from "next/link";
import { Search, ShoppingBag, UserRound } from "lucide-react";
import { footerLinks, navItems } from "@/lib/catalog";

export function CatalogImage({
  src,
  alt,
  sizes,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`fashion-image ${className}`}
    />
  );
}

export function RouteLogo() {
  return (
    <Link href="/" className="brand-mark" aria-label="Rent My Style home">
      <span className="brand-hanger" />
      <span className="brand-main">Rent My Style</span>
      <span className="brand-sub">.com</span>
    </Link>
  );
}

export function RouteHeader() {
  return (
    <header className="route-header">
      <RouteLogo />
      <nav aria-label="Store navigation">
        {navItems.map((item) => (
          <Link key={item.label} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="route-actions">
        <Link href="/account" aria-label="Account">
          <UserRound size={25} aria-hidden="true" />
        </Link>
        <Link href="/search" aria-label="Search">
          <Search size={26} aria-hidden="true" />
        </Link>
        <Link href="/cart" aria-label="Cart">
          <ShoppingBag size={26} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}

export function RouteFooter() {
  return (
    <footer className="footer">
      <div className="footer-links">
        {footerLinks.map((link) => (
          <Link href={link.href} key={link.label}>
            {link.label}
          </Link>
        ))}
      </div>
      <div className="footer-socials">
        <a href="https://x.com" aria-label="Rent My Style on X">
          X
        </a>
        <a href="https://facebook.com" aria-label="Rent My Style on Facebook">
          f
        </a>
        <a href="https://instagram.com" aria-label="Rent My Style on Instagram">
          ig
        </a>
      </div>
      <p>Copyright 2026 Rent My Style. All Rights Reserved.</p>
      <p>Powered by Rent My Style</p>
    </footer>
  );
}
