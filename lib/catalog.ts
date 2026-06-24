export type MegaKey = "women" | "men" | "cause";

export type Product = {
  slug: string;
  name: string;
  price: string;
  image: string;
  tag: string;
  summary: string;
  description: string;
  categories: string[];
  sizes: string[];
  durations: string[];
  details: string[];
};

export type Collection = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  productSlugs: string[];
  side?: string;
  className?: string;
};

export type NavItem = {
  key?: MegaKey;
  label: string;
  href: string;
};

export type MegaMenu = {
  eyebrow: string;
  title: string;
  image: string;
  columns: Array<{
    heading: string;
    links: Array<{ label: string; href: string }>;
  }>;
};

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const pexels = (id: string, width = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

export const images = {
  bride: pexels("25311228", 1800),
  groom:
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1600&q=80",
  couple: pexels("22591475", 1800),
  detail: pexels("27164016", 1800),
  portrait:
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1600&q=80",
  party: pexels("22591475", 1800),
  editorial:
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80",
  rack:
    "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1600&q=80",
};

export const products: Product[] = [
  {
    slug: "silver-patterned-blazer",
    name: "Silver Patterned Blazer",
    price: "Rs. 2,800.00",
    image: images.groom,
    tag: "New arrivals",
    summary: "A sharp formal blazer for cocktail nights and reception entrances.",
    description:
      "A refined tailored blazer with a clean evening silhouette, best styled with black trousers, polished shoes and minimal accessories.",
    categories: ["mens-wear", "new-arrivals", "cocktail-collection", "top-rated"],
    sizes: ["S", "M", "L", "XL"],
    durations: ["3 days", "4 days", "7 days"],
    details: ["Dry cleaned before dispatch", "Steam finished", "Return pickup included"],
  },
  {
    slug: "maroon-bodycon-gown",
    name: "Maroon Bodycon Gown",
    price: "Rs. 4,500.00",
    image: images.portrait,
    tag: "Trend alerts",
    summary: "A sculpted evening gown for cocktail and black-tie celebrations.",
    description:
      "A sleek statement gown designed for a polished evening look. Pair it with chandelier earrings and a small clutch.",
    categories: ["womens-wear", "gowns", "cocktail-collection", "party-edit"],
    sizes: ["XS", "S", "M", "L"],
    durations: ["3 days", "4 days", "7 days"],
    details: ["Alteration support available", "Sanitized garment bag", "Stylist notes included"],
  },
  {
    slug: "cream-embroidered-sherwani",
    name: "Cream Embroidered Sherwani",
    price: "Rs. 6,500.00",
    image: images.detail,
    tag: "Mens wear",
    summary: "A ceremonial sherwani with ornate embroidery and polished finish.",
    description:
      "A wedding-ready sherwani for groomsmen, family ceremonies and reception portraits. The look includes a rich formal profile with classic detail.",
    categories: ["mens-wear", "sherwanis", "wedding", "reception", "top-rated"],
    sizes: ["S", "M", "L", "XL"],
    durations: ["3 days", "4 days", "7 days"],
    details: ["Fit call before dispatch", "Matching styling suggestions", "Return pickup included"],
  },
  {
    slug: "off-white-dhoti-set",
    name: "Off-White Dhoti Set",
    price: "Rs. 5,500.00",
    image: images.couple,
    tag: "Ceremony edit",
    summary: "A graceful off-white set for wedding rituals and festive ceremonies.",
    description:
      "A soft ceremonial set with an elegant drape, ideal for intimate wedding events, daytime rituals and family portraits.",
    categories: ["mens-wear", "kurtas", "wedding", "mehendi", "sangeet"],
    sizes: ["S", "M", "L", "XL"],
    durations: ["3 days", "4 days", "7 days"],
    details: ["Freshly pressed", "Accessory pairing available", "Damage protection option"],
  },
  {
    slug: "mirror-work-lehenga",
    name: "Mirror Work Lehenga",
    price: "Rs. 8,200.00",
    image: images.bride,
    tag: "Rent My Style exclusive",
    summary: "A luminous lehenga for sangeet, mehendi and destination weddings.",
    description:
      "A camera-loving lehenga with rich shine and movement. Built for dance floors, portrait sessions and entrance moments.",
    categories: ["womens-wear", "lehengas", "sangeet", "mehendi", "rent-my-style-exclusive"],
    sizes: ["XS", "S", "M", "L", "XL"],
    durations: ["3 days", "4 days", "7 days"],
    details: ["Blouse fit guidance", "Jewellery pairing notes", "Luxury garment packaging"],
  },
  {
    slug: "champagne-cocktail-saree",
    name: "Champagne Cocktail Saree",
    price: "Rs. 5,900.00",
    image: images.editorial,
    tag: "Party edit",
    summary: "A fluid saree for cocktail evenings and modern reception styling.",
    description:
      "A contemporary saree edit for a polished, high-impact event look without the pressure of buying for one occasion.",
    categories: ["womens-wear", "sarees", "cocktail-collection", "party-edit", "reception"],
    sizes: ["Free size"],
    durations: ["3 days", "4 days", "7 days"],
    details: ["Pre-drape help available", "Blouse measurement support", "Return pickup included"],
  },
  {
    slug: "velvet-bandhgala",
    name: "Velvet Bandhgala",
    price: "Rs. 4,900.00",
    image: images.groom,
    tag: "Top rated",
    summary: "A structured bandhgala for receptions, engagement nights and formal dinners.",
    description:
      "A formal menswear staple with a modern fit. Style it with a pocket square for a crisp evening look.",
    categories: ["mens-wear", "bandhgalas", "engagement", "reception", "top-rated"],
    sizes: ["S", "M", "L", "XL"],
    durations: ["3 days", "4 days", "7 days"],
    details: ["Measurement check", "Pressed before delivery", "Optional accessories"],
  },
  {
    slug: "emerald-anarkali",
    name: "Emerald Anarkali",
    price: "Rs. 4,800.00",
    image: images.party,
    tag: "Festive edit",
    summary: "A rich anarkali for festive dinners, engagement functions and family events.",
    description:
      "An easy formal choice with graceful movement and a celebratory finish, ready for day-to-night event styling.",
    categories: ["womens-wear", "anarkalis", "engagement", "mehendi", "sangeet"],
    sizes: ["XS", "S", "M", "L", "XL"],
    durations: ["3 days", "4 days", "7 days"],
    details: ["Fit notes included", "Sanitized packaging", "Doorstep pickup"],
  },
];

const womensProductSlugs = [
  "mirror-work-lehenga",
  "maroon-bodycon-gown",
  "champagne-cocktail-saree",
  "emerald-anarkali",
];

const mensProductSlugs = [
  "silver-patterned-blazer",
  "cream-embroidered-sherwani",
  "off-white-dhoti-set",
  "velvet-bandhgala",
];

const allProductSlugs = [...womensProductSlugs, ...mensProductSlugs];

export const collections: Collection[] = [
  {
    slug: "womens-wear",
    title: "Womens Wear",
    subtitle: "For Her",
    description: "Lehengas, gowns, sarees, anarkalis and accessories for every celebration.",
    image: images.bride,
    productSlugs: womensProductSlugs,
  },
  {
    slug: "mens-wear",
    title: "Mens Wear",
    subtitle: "For Him",
    description: "Sherwanis, bandhgalas, kurtas and refined formalwear for modern celebrations.",
    image: images.groom,
    productSlugs: mensProductSlugs,
  },
  {
    slug: "new-arrivals",
    title: "New Arrivals",
    subtitle: "Freshly added",
    description: "Recently added rental looks selected for the current event season.",
    image: images.party,
    productSlugs: ["silver-patterned-blazer", "mirror-work-lehenga", "champagne-cocktail-saree"],
  },
  {
    slug: "cocktail-collection",
    title: "The Cocktail Collection",
    subtitle: "Evening ready",
    description: "Statement pieces for cocktail nights, black-tie events and reception afterparties.",
    image: images.editorial,
    side: "Fashion on the rocks",
    className: "tile-wide",
    productSlugs: ["maroon-bodycon-gown", "champagne-cocktail-saree", "silver-patterned-blazer"],
  },
  {
    slug: "top-rated",
    title: "Top Rated",
    subtitle: "Most loved",
    description: "The outfits customers keep coming back to for reliable polish.",
    image: images.bride,
    side: "Most loved",
    className: "tile-small",
    productSlugs: ["mirror-work-lehenga", "cream-embroidered-sherwani", "velvet-bandhgala"],
  },
  {
    slug: "rent-my-style-exclusive",
    title: "Rent My Style Exclusive",
    subtitle: "Only here",
    description: "Special pieces selected for unmistakable ceremony and editorial impact.",
    image: images.detail,
    side: "Only here",
    className: "tile-portrait",
    productSlugs: ["mirror-work-lehenga", "cream-embroidered-sherwani", "emerald-anarkali"],
  },
  {
    slug: "party-edit",
    title: "The Party Edit",
    subtitle: "Sunset to sunrise",
    description: "Easy high-impact outfits for parties, sangeets and dance-floor nights.",
    image: images.editorial,
    side: "Sunset to sunrise",
    className: "tile-wide-short",
    productSlugs: ["maroon-bodycon-gown", "champagne-cocktail-saree", "emerald-anarkali"],
  },
  {
    slug: "lehengas",
    title: "Lehengas",
    subtitle: "Wedding drama",
    description: "Lehengas for sangeet, mehendi, engagement and destination-wedding moments.",
    image: images.bride,
    productSlugs: ["mirror-work-lehenga"],
  },
  {
    slug: "gowns",
    title: "Gowns",
    subtitle: "Evening silhouettes",
    description: "Formal gowns for cocktails, receptions and black-tie celebrations.",
    image: images.portrait,
    productSlugs: ["maroon-bodycon-gown"],
  },
  {
    slug: "sarees",
    title: "Sarees",
    subtitle: "Drape edits",
    description: "Sarees and blouse pairings for classic and contemporary event styling.",
    image: images.editorial,
    productSlugs: ["champagne-cocktail-saree"],
  },
  {
    slug: "anarkalis",
    title: "Anarkalis",
    subtitle: "Festive movement",
    description: "Anarkalis that work across engagement, mehendi and family celebrations.",
    image: images.party,
    productSlugs: ["emerald-anarkali"],
  },
  {
    slug: "indo-western",
    title: "Indo-Western",
    subtitle: "Modern festive",
    description: "Fusion silhouettes for cocktails, sangeets and modern wedding events.",
    image: images.editorial,
    productSlugs: ["maroon-bodycon-gown", "champagne-cocktail-saree", "emerald-anarkali"],
  },
  {
    slug: "earrings",
    title: "Earrings",
    subtitle: "Accessory edit",
    description: "Statement earrings paired with womens rental looks for every event.",
    image: images.detail,
    productSlugs: womensProductSlugs,
  },
  {
    slug: "necklaces",
    title: "Necklaces",
    subtitle: "Accessory edit",
    description: "Necklaces styled for lehengas, sarees, gowns and anarkalis.",
    image: images.bride,
    productSlugs: womensProductSlugs,
  },
  {
    slug: "bangles",
    title: "Bangles",
    subtitle: "Accessory edit",
    description: "Ceremony-ready bangles and bracelet pairings for festive rentals.",
    image: images.party,
    productSlugs: ["mirror-work-lehenga", "emerald-anarkali", "champagne-cocktail-saree"],
  },
  {
    slug: "clutches",
    title: "Clutches",
    subtitle: "Accessory edit",
    description: "Evening clutches selected for cocktail, reception and party outfits.",
    image: images.editorial,
    productSlugs: ["maroon-bodycon-gown", "champagne-cocktail-saree", "mirror-work-lehenga"],
  },
  {
    slug: "headwear",
    title: "Headwear",
    subtitle: "Accessory edit",
    description: "Hair accessories, veils and occasion accents for statement styling.",
    image: images.portrait,
    productSlugs: womensProductSlugs,
  },
  {
    slug: "sherwanis",
    title: "Sherwanis",
    subtitle: "Ceremony ready",
    description: "Sherwanis and ceremonial menswear for wedding events.",
    image: images.detail,
    productSlugs: ["cream-embroidered-sherwani", "off-white-dhoti-set"],
  },
  {
    slug: "bandhgalas",
    title: "Bandhgalas",
    subtitle: "Formal polish",
    description: "Structured formalwear for evening events and receptions.",
    image: images.groom,
    productSlugs: ["velvet-bandhgala", "silver-patterned-blazer"],
  },
  {
    slug: "tuxedos",
    title: "Tuxedos",
    subtitle: "Black-tie formals",
    description: "Dinner jackets and formal evening looks for reception and black-tie nights.",
    image: images.groom,
    productSlugs: ["silver-patterned-blazer", "velvet-bandhgala"],
  },
  {
    slug: "kurtas",
    title: "Kurtas",
    subtitle: "Festive comfort",
    description: "Kurta and dhoti sets for mehendi, puja and daytime ceremony dressing.",
    image: images.couple,
    productSlugs: ["off-white-dhoti-set", "cream-embroidered-sherwani"],
  },
  {
    slug: "suits",
    title: "Suits",
    subtitle: "Tailored polish",
    description: "Suits and blazer-led formalwear for parties, cocktails and receptions.",
    image: images.groom,
    productSlugs: ["silver-patterned-blazer", "velvet-bandhgala"],
  },
  {
    slug: "safas",
    title: "Safas",
    subtitle: "Accessory edit",
    description: "Mens safa and turban pairings for wedding and baraat styling.",
    image: images.detail,
    productSlugs: mensProductSlugs,
  },
  {
    slug: "brooches",
    title: "Brooches",
    subtitle: "Accessory edit",
    description: "Brooch accents styled with sherwanis, bandhgalas and formal jackets.",
    image: images.groom,
    productSlugs: mensProductSlugs,
  },
  {
    slug: "pocket-squares",
    title: "Pocket Squares",
    subtitle: "Accessory edit",
    description: "Pocket squares for crisp reception and cocktail menswear.",
    image: images.editorial,
    productSlugs: ["silver-patterned-blazer", "velvet-bandhgala"],
  },
  {
    slug: "stoles",
    title: "Stoles",
    subtitle: "Accessory edit",
    description: "Formal stoles and drapes for ceremonial menswear pairings.",
    image: images.detail,
    productSlugs: ["cream-embroidered-sherwani", "off-white-dhoti-set", "velvet-bandhgala"],
  },
  {
    slug: "cufflinks",
    title: "Cufflinks",
    subtitle: "Accessory edit",
    description: "Cufflinks and small finishing details for tailored rental looks.",
    image: images.groom,
    productSlugs: mensProductSlugs,
  },
  {
    slug: "wedding",
    title: "Wedding",
    subtitle: "Main event",
    description: "Outfits for wedding ceremonies, family portraits and high-visibility moments.",
    image: images.couple,
    productSlugs: ["mirror-work-lehenga", "cream-embroidered-sherwani", "off-white-dhoti-set"],
  },
  {
    slug: "mehendi",
    title: "Mehendi",
    subtitle: "Daylight color",
    description: "Comfortable festive looks for mehendi events and daytime celebrations.",
    image: images.party,
    productSlugs: ["emerald-anarkali", "off-white-dhoti-set", "mirror-work-lehenga"],
  },
  {
    slug: "sangeet",
    title: "Sangeet",
    subtitle: "Dance-floor ready",
    description: "Rental looks made for movement, shine and photographs.",
    image: images.bride,
    productSlugs: ["mirror-work-lehenga", "emerald-anarkali", "off-white-dhoti-set"],
  },
  {
    slug: "reception",
    title: "Reception",
    subtitle: "Evening entrance",
    description: "Polished pieces for reception dinners, formal photos and afterparties.",
    image: images.editorial,
    productSlugs: ["champagne-cocktail-saree", "cream-embroidered-sherwani", "velvet-bandhgala"],
  },
  {
    slug: "engagement",
    title: "Engagement",
    subtitle: "Ring ceremony",
    description: "Elegant outfits for engagement, roka and close-family celebration moments.",
    image: images.party,
    productSlugs: ["emerald-anarkali", "velvet-bandhgala", "mirror-work-lehenga"],
  },
  {
    slug: "black-tie",
    title: "Black Tie",
    subtitle: "Formal evening",
    description: "Sharp rentals for black-tie dinners, receptions and evening party codes.",
    image: images.groom,
    productSlugs: ["silver-patterned-blazer", "maroon-bodycon-gown", "champagne-cocktail-saree"],
  },
];

export const navItems: NavItem[] = [
  { key: "women", label: "Womens Wear", href: "/collections/womens-wear" },
  { key: "men", label: "Mens Wear", href: "/collections/mens-wear" },
  { key: "cause", label: "Rent For A Cause", href: "/rent-for-a-cause" },
  { label: "Blog", href: "/blog" },
];

const link = (label: string, href?: string) => ({
  label,
  href: href ?? `/collections/${slugify(label)}`,
});

export const megaMenus: Record<MegaKey, MegaMenu> = {
  women: {
    eyebrow: "Curated for her",
    title: "Ceremony to afterparty",
    image: images.bride,
    columns: [
      {
        heading: "Clothing",
        links: [
          link("Lehengas"),
          link("Gowns"),
          link("Sarees"),
          link("Anarkalis"),
          link("Indo-Western"),
        ],
      },
      {
        heading: "Accessories",
        links: [
          link("Earrings"),
          link("Necklaces"),
          link("Bangles"),
          link("Clutches"),
          link("Headwear"),
        ],
      },
      {
        heading: "Occasions",
        links: [
          link("Engagement"),
          link("Mehendi"),
          link("Sangeet"),
          link("Cocktail", "/collections/cocktail-collection"),
          link("Reception"),
        ],
      },
    ],
  },
  men: {
    eyebrow: "Sharp for him",
    title: "Tailored celebrations",
    image: images.groom,
    columns: [
      {
        heading: "Clothing",
        links: [
          link("Sherwanis"),
          link("Bandhgalas"),
          link("Tuxedos"),
          link("Kurtas"),
          link("Suits"),
        ],
      },
      {
        heading: "Accessories",
        links: [
          link("Safas"),
          link("Brooches"),
          link("Pocket Squares"),
          link("Stoles"),
          link("Cufflinks"),
        ],
      },
      {
        heading: "Occasions",
        links: [
          link("Wedding"),
          link("Reception"),
          link("Sangeet"),
          link("Black Tie"),
          link("Party Edit", "/collections/party-edit"),
        ],
      },
    ],
  },
  cause: {
    eyebrow: "Wardrobe with purpose",
    title: "Lease, earn, give back",
    image: images.rack,
    columns: [
      {
        heading: "Lend",
        links: [
          link("List your closet", "/rent-for-a-cause"),
          link("Quality checks", "/pages/faqs"),
          link("Owner dashboard", "/account"),
        ],
      },
      {
        heading: "Impact",
        links: [
          link("Donate earnings", "/rent-for-a-cause"),
          link("Partner causes", "/rent-for-a-cause"),
          link("Circular fashion", "/blog/circular-fashion-rentals"),
        ],
      },
      {
        heading: "Support",
        links: [
          link("Pickup care", "/pages/return-policy"),
          link("Cleaning", "/pages/faqs"),
          link("Insurance", "/pages/terms-and-conditions"),
          link("FAQs", "/pages/faqs"),
        ],
      },
    ],
  },
};

export const collectionTiles = collections.filter((collection) => collection.className);

export const blogPosts = [
  {
    slug: "how-to-rent-wedding-outfits",
    title: "How To Rent Wedding Outfits Without Stress",
    excerpt: "A practical guide to sizes, dates, delivery windows and styling decisions.",
    image: images.couple,
  },
  {
    slug: "cocktail-dressing-guide",
    title: "The Cocktail Dressing Guide",
    excerpt: "How to choose statement looks for evening events without buying another outfit.",
    image: images.editorial,
  },
  {
    slug: "circular-fashion-rentals",
    title: "Why Circular Fashion Feels Better",
    excerpt: "Rentals help one beautiful garment live more stories.",
    image: images.rack,
  },
];

export const infoPages = [
  {
    slug: "about-us",
    title: "About Us",
    body: "Rent My Style is a curated fashion rental marketplace for weddings, parties and milestone celebrations.",
  },
  {
    slug: "contact-us",
    title: "Contact Us",
    body: "Reach us at hello@rentmystyle.com for styling, delivery and rental support.",
  },
  {
    slug: "faqs",
    title: "FAQs",
    body: "Choose an outfit, select the date and rental duration, and we handle delivery, cleaning and pickup.",
  },
  {
    slug: "media",
    title: "Media",
    body: "For partnerships, styling credits and press enquiries, contact media@rentmystyle.com.",
  },
  {
    slug: "cancellation-policy",
    title: "Cancellation Policy",
    body: "Orders can be cancelled before dispatch. Final terms depend on event date, customization and delivery status.",
  },
  {
    slug: "return-policy",
    title: "Return Policy",
    body: "Return pickup is scheduled after your rental window. Garments should be returned with all accessories and packaging.",
  },
  {
    slug: "terms-and-conditions",
    title: "T&C",
    body: "Rentals are subject to availability, security checks, care terms and damage assessment.",
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    body: "We use your information to process rentals, coordinate delivery, support fittings and improve the service.",
  },
  {
    slug: "why-rent-for-a-cause",
    title: "Why Rent For A Cause",
    body: "Join our program to lend your wardrobe and support sustainable fashion. Earn from rentals while helping good causes.",
  },
  {
    slug: "cookie-policy",
    title: "Cookie Policy",
    body: "Cookies help us remember preferences, analyze traffic and improve browsing across the store.",
  },
];

export const footerLinks = [
  { label: "About Us", href: "/pages/about-us" },
  { label: "Contact Us", href: "/pages/contact-us" },
  { label: "FAQs", href: "/pages/faqs" },
  { label: "Media", href: "/pages/media" },
  { label: "Cancellation Policy", href: "/pages/cancellation-policy" },
  { label: "Return Policy", href: "/pages/return-policy" },
  { label: "T&C", href: "/pages/terms-and-conditions" },
  { label: "Privacy Policy", href: "/pages/privacy-policy" },
  { label: "Cookie Policy", href: "/pages/cookie-policy" },
  { label: "Blog", href: "/blog" },
];

export const productPath = (product: Product) => `/products/${product.slug}`;

export const titleFromSlug = (slug: string) =>
  slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export const getProduct = (slug: string) =>
  products.find((product) => product.slug === slug);

export const getCollection = (slug: string) =>
  collections.find((collection) => collection.slug === slug);

export const makeCollectionFallback = (slug: string): Collection => {
  const normalizedSlug = slugify(slug || "new-arrivals");
  const title = titleFromSlug(normalizedSlug);
  const lowerTitle = title.toLowerCase();
  const looks =
    lowerTitle.includes("men") ||
    lowerTitle.includes("tuxedo") ||
    lowerTitle.includes("kurta") ||
    lowerTitle.includes("safa") ||
    lowerTitle.includes("cufflink")
      ? mensProductSlugs
      : lowerTitle.includes("earring") ||
          lowerTitle.includes("necklace") ||
          lowerTitle.includes("bangle") ||
          lowerTitle.includes("clutch") ||
          lowerTitle.includes("headwear")
        ? womensProductSlugs
        : allProductSlugs;

  return {
    slug: normalizedSlug,
    title,
    subtitle: "Curated demo edit",
    description: `${title} rental pieces, styling filters and demo products for this category.`,
    image: images.rack,
    productSlugs: looks,
  };
};

export const getCollectionProducts = (collection: Collection) =>
  collection.productSlugs
    .map((slug) => getProduct(slug))
    .filter((product): product is Product => Boolean(product));

export const getProductsByQuery = (query: string) => {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return products;
  return products.filter((product) =>
    [product.name, product.tag, product.summary, product.description, ...product.categories]
      .join(" ")
      .toLowerCase()
      .includes(normalized),
  );
};

export const getBlogPost = (slug: string) =>
  blogPosts.find((post) => post.slug === slug);

export const getInfoPage = (slug: string) =>
  infoPages.find((page) => page.slug === slug);
