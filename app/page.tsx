"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  AtSign,
  CalendarDays,
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Gem,
  HeartHandshake,
  Menu,
  MousePointerClick,
  PackageCheck,
  Ruler,
  Search,
  ShoppingBag,
  Sparkles,
  Truck,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  collectionTiles,
  footerLinks,
  images,
  megaMenus,
  navItems,
  productPath,
  products,
  type MegaKey,
  type Product,
} from "@/lib/catalog";

type Panel = "search" | "cart" | "account" | "menu" | "quick" | null;

const heroSlides = [
  {
    title: "Style is a choice.",
    note: "Make yours.",
    left: images.bride,
    right: images.groom,
  },
  {
    title: "Lease the moment.",
    note: "Return the stress.",
    left: images.couple,
    right: images.detail,
  },
];

const processSteps: Array<{
  title: string;
  text: string;
  icon: LucideIcon;
}> = [
  {
    title: "Make your choice",
    text: "Browse the edit and pick an outfit to lease with ease.",
    icon: MousePointerClick,
  },
  {
    title: "The dream fit",
    text: "Choose your size, delivery date and rental duration.",
    icon: Ruler,
  },
  {
    title: "Style your look",
    text: "Add accessories selected to complement your outfit.",
    icon: Sparkles,
  },
  {
    title: "Delivery to your doorstep",
    text: "We custom fit, clean and deliver before the event.",
    icon: Truck,
  },
  {
    title: "Look picture perfect",
    text: "Own the room. Pickup is on us after the event.",
    icon: Camera,
  },
];

const testimonials = [
  {
    quote:
      "I wore a mirror-work lehenga for my best friend's destination wedding and the fitting was perfect.",
    name: "Shreshtha H.",
  },
  {
    quote:
      "The packaging was spot-on, the look arrived early, and I received compliments all evening.",
    name: "Juhi S.",
  },
  {
    quote:
      "We booked at the last minute and still got a complete outfit that looked custom planned.",
    name: "Avantika G.",
  },
];

const instagramImages = [
  images.bride,
  images.groom,
  images.couple,
  images.detail,
  images.party,
  images.editorial,
];

function FashionImage({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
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

function Logo() {
  return (
    <Link href="/" className="brand-mark" aria-label="Rent My Style home">
      <span className="brand-hanger" />
      <span className="brand-main">Rent My Style</span>
      <span className="brand-sub">.com</span>
    </Link>
  );
}

function ProductCard({
  product,
  onQuickView,
  onAdd,
}: {
  product: Product;
  onQuickView: (product: Product) => void;
  onAdd: (product: Product) => void;
}) {
  return (
    <article className="product-card">
      <button
        className="product-image-button"
        type="button"
        onClick={() => onQuickView(product)}
        aria-label={`Open ${product.name}`}
      >
        <span className="product-image-wrap">
          <FashionImage
            src={product.image}
            alt={product.name}
            sizes="(max-width: 700px) 80vw, 320px"
          />
        </span>
        <span className="quick-badge">
          <Search size={16} aria-hidden="true" />
          Quick view
        </span>
      </button>
      <Link className="product-name-link" href={productPath(product)}>
        {product.name}
      </Link>
      <span>{product.price}</span>
      <Link className="plain-product-action" href={productPath(product)}>
        View details
      </Link>
      <button className="plain-product-action" type="button" onClick={() => onAdd(product)}>
        <ShoppingBag size={16} aria-hidden="true" />
        Add to lease
      </button>
    </article>
  );
}

export default function Home() {
  const [activeMenu, setActiveMenu] = useState<MegaKey | null>(null);
  const [activeMobileMenu, setActiveMobileMenu] = useState<MegaKey | null>("women");
  const [panel, setPanel] = useState<Panel>(null);
  const [heroIndex, setHeroIndex] = useState(0);
  const [designerIndex, setDesignerIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(products[0]);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedDuration, setSelectedDuration] = useState("4 days");
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroSlides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("modal-open", panel !== null);
    return () => document.body.classList.remove("modal-open");
  }, [panel]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return products.slice(0, 3);
    const query = searchQuery.toLowerCase();
    return products.filter((product) => product.name.toLowerCase().includes(query));
  }, [searchQuery]);

  const openQuickView = (product: Product) => {
    setSelectedProduct(product);
    setPanel("quick");
  };

  const addToCart = (product: Product) => {
    setCartItems((items) => [...items, product]);
    setPanel("cart");
  };

  const designerSlides = [images.detail, images.bride, images.couple];
  const hero = heroSlides[heroIndex];

  return (
    <div id="top" className="site-shell">
      <div className="announcement">
        Did you know you can make money from your personal wardrobe? <strong>Earn with us!</strong>
      </div>

      <header
        className={`site-header ${isScrolled || activeMenu || panel === "menu" ? "is-solid" : ""}`}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="header-inner">
          <button
            className="icon-button mobile-only"
            type="button"
            aria-label="Open menu"
            onClick={() => setPanel("menu")}
          >
            <Menu size={27} aria-hidden="true" />
          </button>

          <Logo />

          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map((item) =>
              item.key ? (
                <Link
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => setActiveMenu(item.key ?? null)}
                  onClick={() => setActiveMenu(item.key ?? null)}
                >
                  {item.label}
                  <ChevronDown size={15} aria-hidden="true" />
                </Link>
              ) : (
                <Link key={item.label} href={item.href}>
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="header-actions">
            <Link
              className="icon-button"
              href="/account"
              aria-label="Open account page"
              title="Account"
            >
              <UserRound size={28} aria-hidden="true" />
            </Link>
            <button
              className="icon-button"
              type="button"
              aria-label="Open search"
              title="Search"
              onClick={() => setPanel("search")}
            >
              <Search size={29} aria-hidden="true" />
            </button>
            <Link
              className="bag-button"
              href="/cart"
              aria-label="Open cart page"
              title="Cart"
            >
              <ShoppingBag size={29} aria-hidden="true" />
              <span>{cartItems.length}</span>
            </Link>
          </div>
        </div>

        {activeMenu ? (
          <div className="mega-menu">
            <div className="mega-image">
              <FashionImage
                src={megaMenus[activeMenu].image}
                alt={megaMenus[activeMenu].title}
                sizes="360px"
              />
            </div>
            <div className="mega-intro">
              <span>{megaMenus[activeMenu].eyebrow}</span>
              <strong>{megaMenus[activeMenu].title}</strong>
            </div>
            {megaMenus[activeMenu].columns.map((column) => (
              <div key={column.heading} className="mega-column">
                <h3>{column.heading}</h3>
                {column.links.map((link) => (
                  <Link key={link.label} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        ) : null}
      </header>

      <section className="hero" aria-label="Rent My Style editorial hero">
        <div className="hero-media hero-media-left">
          <FashionImage src={hero.left} alt="Designer rental outfit" sizes="45vw" priority />
        </div>
        <div className="hero-media hero-media-right">
          <FashionImage src={hero.right} alt="Menswear rental outfit" sizes="45vw" priority />
        </div>
        <div className="hero-shade" />

        <div className="hero-content">
          <h1>{hero.title}</h1>
          <p>{hero.note}</p>
          <div className="hero-actions">
            <Link className="square-cta" href="/collections/womens-wear">
              Rent Womens Wear
            </Link>
            <Link className="square-cta" href="/collections/mens-wear">
              Rent Mens Wear
            </Link>
          </div>
        </div>

        <div className="hero-dots" aria-label="Hero slides">
          {heroSlides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              className={index === heroIndex ? "active" : ""}
              onClick={() => setHeroIndex(index)}
              aria-label={`Show slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      <main>
        <section className="split-entrance" aria-label="Shop women and men">
          <Link id="women" href="/collections/womens-wear" className="gender-card">
            <FashionImage src={images.bride} alt="For her rental styling" sizes="(max-width: 800px) 100vw, 50vw" />
            <span>For Her</span>
          </Link>
          <Link id="men" href="/collections/mens-wear" className="gender-card">
            <FashionImage src={images.groom} alt="For him rental styling" sizes="(max-width: 800px) 100vw, 50vw" />
            <span>For Him</span>
          </Link>
        </section>

        <section className="process-band" aria-label="How rentals work">
          <div className="process-grid">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article key={step.title} className="process-step">
                  <Icon size={39} strokeWidth={1.4} aria-hidden="true" />
                  <h2>
                    {index + 1}. {step.title}
                  </h2>
                  <p>{step.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="latest" className="editorial-row">
          <div className="feature-copy">
            <span>New arrivals</span>
            <h2>The Latest Scoop</h2>
            <p>Get event-ready in the freshest looks of the season.</p>
            <Link className="dark-cta" href="/collections/new-arrivals">
              Rent Now
            </Link>
            <ProductCard product={products[0]} onQuickView={openQuickView} onAdd={addToCart} />
          </div>
          <div className="feature-image">
            <FashionImage src={images.party} alt="Latest rental collection" sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </section>

        <section id="collections" className="collection-mosaic" aria-label="Trending collections">
          {collectionTiles.map((tile) => (
            <Link key={tile.title} className={`mosaic-tile ${tile.className}`} href={`/collections/${tile.slug}`}>
              <FashionImage src={tile.image} alt={tile.title} sizes="(max-width: 900px) 100vw, 33vw" />
              <span className="side-caption">{tile.side}</span>
              <strong>{tile.title}</strong>
            </Link>
          ))}
        </section>

        <section className="editorial-row reverse">
          <div className="feature-copy">
            <span>Trend alerts</span>
            <h2>Derisk Your Style Experiment</h2>
            <p>Be any version of yourself without burning your pockets.</p>
            <Link className="dark-cta" href="/collections/party-edit">
              Rent Now
            </Link>
            <ProductCard product={products[1]} onQuickView={openQuickView} onAdd={addToCart} />
          </div>
          <div className="feature-image">
            <FashionImage src={images.detail} alt="Designer outfit detail" sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </section>

        <section id="blog" className="blog-band">
          <div>
            <h2>The Rent My Style Blog</h2>
            <p>The latest in fashion, fit and repeat-worthy dressing.</p>
            <Link className="outline-cta" href="/blog">
              Read Now
            </Link>
          </div>
        </section>

        <section id="mens" className="editorial-row">
          <div className="feature-copy">
            <span>Mens wear</span>
            <h2>Why Should Girls Have All The Fun?</h2>
            <p>For the dapper and uber stylish modern man.</p>
            <Link className="dark-cta" href="/collections/mens-wear">
              Rent Now
            </Link>
            <div className="mini-product-grid">
              <ProductCard product={products[2]} onQuickView={openQuickView} onAdd={addToCart} />
              <ProductCard product={products[3]} onQuickView={openQuickView} onAdd={addToCart} />
            </div>
          </div>
          <div className="feature-image">
            <FashionImage src={images.groom} alt="Mens rental fashion" sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </section>

        <section className="designer-section" aria-label="Designer quality">
          <div className="designer-gallery">
            <button
              className="slider-arrow left"
              type="button"
              aria-label="Previous designer image"
              onClick={() =>
                setDesignerIndex((index) => (index - 1 + designerSlides.length) % designerSlides.length)
              }
            >
              <ChevronLeft size={38} aria-hidden="true" />
            </button>
            <FashionImage
              src={designerSlides[designerIndex]}
              alt="Designer quality rental outfit"
              sizes="(max-width: 900px) 100vw, 72vw"
            />
            <button
              className="slider-arrow right"
              type="button"
              aria-label="Next designer image"
              onClick={() => setDesignerIndex((index) => (index + 1) % designerSlides.length)}
            >
              <ChevronRight size={38} aria-hidden="true" />
            </button>
          </div>
          <div className="designer-copy">
            <span>Designers</span>
            <h2>Quality Is A Habit</h2>
            <p>
              Every outfit we onboard goes through screening, repairs and finishing checks so you
              lease only pieces with craftsmanship worth remembering.
            </p>
            <Link className="dark-cta" href="/designers">
              View All Designers
            </Link>
          </div>
        </section>

        <section className="testimonial-section" aria-label="Customer testimonials">
          <h2>Join The Revolution</h2>
          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="testimonial">
                <span aria-hidden="true">&quot;</span>
                <p>{testimonial.quote}</p>
                <div className="wave" />
                <strong>{testimonial.name}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="instagram-section" aria-label="Instagram gallery">
          <div className="instagram-head">
            <h2>Instagram</h2>
            <a className="dark-cta small" href="https://instagram.com" target="_blank" rel="noreferrer">
              <AtSign size={17} aria-hidden="true" />
              Follow Us
            </a>
          </div>
          <div className="instagram-strip">
            {instagramImages.map((image, index) => (
              <a href="https://instagram.com" target="_blank" rel="noreferrer" key={`${image}-${index}`} className="instagram-tile">
                <FashionImage src={image} alt={`Rent My Style social look ${index + 1}`} sizes="210px" />
              </a>
            ))}
          </div>
        </section>
      </main>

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

      {panel ? <button className="panel-scrim" type="button" aria-label="Close panel" onClick={() => setPanel(null)} /> : null}

      {panel === "search" ? (
        <aside className="top-panel" aria-label="Search panel">
          <button className="close-button" type="button" aria-label="Close search" onClick={() => setPanel(null)}>
            <X size={24} aria-hidden="true" />
          </button>
          <form className="search-form" action="/search" method="get">
            <label htmlFor="site-search">Search</label>
            <div>
              <Search size={24} aria-hidden="true" />
              <input
                id="site-search"
                name="q"
                type="search"
                placeholder="Search store..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                autoFocus
              />
              <button type="submit" aria-label="Submit search">
                <ArrowRight size={25} aria-hidden="true" />
              </button>
            </div>
          </form>
          <div className="search-results">
            {searchResults.length ? (
              searchResults.map((product) => (
                <button key={product.name} type="button" onClick={() => openQuickView(product)}>
                  <span className="search-thumb">
                    <FashionImage src={product.image} alt={product.name} sizes="86px" />
                  </span>
                  <span>
                    <strong>{product.name}</strong>
                    <small>{product.price}</small>
                  </span>
                </button>
              ))
            ) : (
              <p>No results found.</p>
            )}
          </div>
        </aside>
      ) : null}

      {panel === "cart" ? (
        <aside className="side-panel" aria-label="Shopping cart">
          <button className="close-button" type="button" aria-label="Close cart" onClick={() => setPanel(null)}>
            <X size={24} aria-hidden="true" />
          </button>
          <h2>Your Shopping Cart</h2>
          {cartItems.length ? (
            <>
              <div className="cart-list">
                {cartItems.map((item, index) => (
                  <article key={`${item.name}-${index}`} className="cart-item">
                    <span className="cart-thumb">
                      <FashionImage src={item.image} alt={item.name} sizes="90px" />
                    </span>
                    <div>
                      <strong>{item.name}</strong>
                      <small>
                        {selectedSize} / {selectedDuration}
                      </small>
                      <span>{item.price}</span>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => setCartItems((items) => items.filter((_, itemIndex) => itemIndex !== index))}
                    >
                      <X size={16} aria-hidden="true" />
                    </button>
                  </article>
                ))}
              </div>
              <Link className="dark-cta full" href="/cart">
                Checkout
              </Link>
            </>
          ) : (
            <div className="empty-cart">
              <ShoppingBag size={54} strokeWidth={1.2} aria-hidden="true" />
              <p>It appears that your cart is currently empty.</p>
              <Link className="dark-cta" href="/collections/new-arrivals" onClick={() => setPanel(null)}>
                Start Renting
              </Link>
            </div>
          )}
        </aside>
      ) : null}

      {panel === "account" ? (
        <aside className="side-panel account-panel" aria-label="Account panel">
          <button className="close-button" type="button" aria-label="Close account" onClick={() => setPanel(null)}>
            <X size={24} aria-hidden="true" />
          </button>
          <h2>My Account</h2>
          <p>Save sizes, track rentals, manage returns and list your own wardrobe pieces.</p>
          <div className="account-actions">
            <Link className="dark-cta full" href="/account">
              <UserRound size={18} aria-hidden="true" />
              Sign In
            </Link>
            <Link className="outline-dark full" href="/rent-for-a-cause">
              <HeartHandshake size={18} aria-hidden="true" />
              List My Closet
            </Link>
          </div>
        </aside>
      ) : null}

      {panel === "menu" ? (
        <aside className="mobile-panel" aria-label="Mobile menu">
          <div className="mobile-panel-head">
            <Logo />
            <button className="close-button" type="button" aria-label="Close menu" onClick={() => setPanel(null)}>
              <X size={25} aria-hidden="true" />
            </button>
          </div>
          {navItems.map((item) =>
            item.key ? (
              <div key={item.label} className="mobile-menu-group">
                <button
                  type="button"
                  onClick={() => setActiveMobileMenu(activeMobileMenu === item.key ? null : item.key ?? null)}
                >
                  {item.label}
                  <ChevronDown size={17} aria-hidden="true" />
                </button>
                {activeMobileMenu === item.key ? (
                  <div>
                    {megaMenus[item.key].columns.flatMap((column) => column.links).map((link) => (
                      <Link href={link.href} key={link.label} onClick={() => setPanel(null)}>
                        {link.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : (
              <Link href={item.href} className="mobile-main-link" key={item.label} onClick={() => setPanel(null)}>
                {item.label}
              </Link>
            ),
          )}
        </aside>
      ) : null}

      {panel === "quick" && selectedProduct ? (
        <aside className="quick-view" aria-label={`${selectedProduct.name} quick view`}>
          <button className="close-button" type="button" aria-label="Close quick view" onClick={() => setPanel(null)}>
            <X size={24} aria-hidden="true" />
          </button>
          <div className="quick-image">
            <FashionImage src={selectedProduct.image} alt={selectedProduct.name} sizes="(max-width: 780px) 100vw, 44vw" />
          </div>
          <div className="quick-copy">
            <span>{selectedProduct.tag}</span>
            <h2>{selectedProduct.name}</h2>
            <p>{selectedProduct.price}</p>
            <div className="rental-control">
              <strong>
                <Ruler size={18} aria-hidden="true" />
                Size
              </strong>
              <div className="segmented">
                {["XS", "S", "M", "L", "XL"].map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={selectedSize === size ? "selected" : ""}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            <div className="rental-control">
              <strong>
                <CalendarDays size={18} aria-hidden="true" />
                Duration
              </strong>
              <div className="segmented">
                {["3 days", "4 days", "7 days"].map((duration) => (
                  <button
                    key={duration}
                    type="button"
                    className={selectedDuration === duration ? "selected" : ""}
                    onClick={() => setSelectedDuration(duration)}
                  >
                    {duration}
                  </button>
                ))}
              </div>
            </div>
            <div className="quality-list">
              <span>
                <PackageCheck size={18} aria-hidden="true" />
                Dry cleaned and steamed
              </span>
              <span>
                <Gem size={18} aria-hidden="true" />
                Designer quality checked
              </span>
            </div>
            <button className="dark-cta full" type="button" onClick={() => addToCart(selectedProduct)}>
              <ShoppingBag size={18} aria-hidden="true" />
              Add To Lease
            </button>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
