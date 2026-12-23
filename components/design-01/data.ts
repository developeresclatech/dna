/**
 * Verified product & editorial content for Design 01 (Figma node 96:1438).
 * Product names & prices cross-checked against https://denimandarchives.com/collections/dna-originals.
 */

export interface D1Product {
  id: string;
  catalogId: string;
  name: string;
  color: string;
  price: string;
  image: string;
  hoverImage?: string;
  alt: string;
  href: string;
  badge?: string;
  imageStyle?: "cropped-tshirt" | "olive-hoodie";
  hoverFit?: "portrait" | "contain";
}

export const D1_ANNOUNCEMENT = "Free U.S. shipping on orders $75+";

export const D1_NAV_LINKS = [
  { label: "New Arrivals", href: "#the-originals", dropdown: null },
  {
    label: "Shop",
    href: "#more-originals",
    dropdown: [
      { label: "The Originals", href: "#the-originals" },
      { label: "More Originals", href: "#more-originals" },
      { label: "Shop the Look", href: "#shop-the-look" },
      { label: "View All Pieces ↗", href: "https://denimandarchives.com/collections/dna-originals" },
    ],
  },
  {
    label: "Collections",
    href: "#categories",
    dropdown: [
      { label: "Hoodies", href: "#categories" },
      { label: "T-Shirts", href: "#categories" },
      { label: "Femme", href: "#categories" },
      { label: "Not Your Average", href: "#not-your-average" },
    ],
  },
  { label: "About", href: "#originals-in-motion", dropdown: null },
] as const;

export const D1_ASSETS = {
  logoWhite: "/assets/design-01/4-white-dna-12.png",
  iconSearch: "/assets/design-01/icon.svg",
  iconAccount: "/assets/design-01/icon-1.svg",
  iconBag: "/assets/design-01/icon-2.svg",
  heroImage: "/assets/design-01/dsc-464411.png",
  campaignNotYourAverage: "/assets/rar/campaign-not-your-average.jpg",
  shopTheLookMain:
    "/assets/design-01/image-dna-originals-styled-look-beside-ablack-vintage-vehicle.png",
  originalsInMotion: "/assets/design-01/dsc-439411.png",
  originalsInMotionVideo: "/assets/rar/originals-in-motion.mp4",
} as const;

export const D1_THE_ORIGINALS: D1Product[] = [
  {
    id: "dna-stitch-cropped-tshirt",
    catalogId: "dna-stitch-cropped-tshirt-chalk",
    name: "DNA Stitch Cropped T-Shirt",
    color: "Chalk",
    price: "$50.00",
    image: "/assets/design-01/dsc-16041.png",
    hoverImage: "/assets/rar/baby-tee-brick-back.jpg",
    alt: "DNA Stitch Cropped T-Shirt — Chalk",
    href: "https://denimandarchives.com/products/white-dna-stitch-shirt",
    badge: "New",
    imageStyle: "cropped-tshirt",
  },
  {
    id: "dna-stitch-dunk-short",
    catalogId: "dna-stitch-dunk-short-cement",
    name: "DNA Stitch Dunk Short",
    color: "Cement Grey",
    price: "$65.00",
    image: "/assets/design-01/image-dna-stitch-dunk-short.png",
    hoverImage: "/assets/design-01/image-dna-stitch-cropped-tshirt.png",
    alt: "DNA Stitch Dunk Short — Cement Grey",
    href: "https://denimandarchives.com/products/grey-dna-stitch-short",
  },
  {
    id: "the-source-hoodie-palo-azul",
    catalogId: "the-source-hoodie-palo-azul",
    name: "The Source Hoodie",
    color: "Palo Azul",
    price: "$85.00",
    image: "/assets/rar/palo-azul-front.jpg",
    hoverImage: "/assets/rar/palo-azul-back.jpg",
    alt: "The Source Hoodie — Palo Azul",
    href: "https://denimandarchives.com/products/core-hoodie",
  },
  {
    id: "the-source-hoodie-olive-smoke",
    catalogId: "the-source-hoodie-olive-smoke",
    name: "The Source Hoodie",
    color: "Olive Smoke",
    price: "$85.00",
    image: "/assets/rar/olive-smoke-front.jpg",
    hoverImage: "/assets/rar/olive-smoke-back.jpg",
    alt: "The Source Hoodie — Olive Smoke",
    href: "https://denimandarchives.com/products/the-source-hoodie-viridis",
  },
];

export const D1_MORE_ORIGINALS: D1Product[] = [
  {
    id: "the-source-tee-astro-grey",
    catalogId: "the-source-tee-astro-grey",
    name: "The Source Tee",
    color: "Astro Grey",
    price: "$65.00",
    image: "/assets/design-01/image-the-source-tee.png",
    hoverImage: "/assets/design-01/image-the-source-tee-2.png",
    alt: "The Source Tee — Astro Grey",
    href: "https://denimandarchives.com/products/the-source-tee-astro-grey",
  },
  {
    id: "not-your-average-baby-tee-washed-navy",
    catalogId: "not-your-average-baby-tee-navy",
    name: "Not Your Average Baby Tee",
    color: "Washed Navy",
    price: "$38.00",
    image: "/assets/rar/baby-tee-navy-studio-front.jpg",
    hoverImage: "/assets/rar/baby-tee-navy-studio-back.jpg",
    alt: "Not Your Average Baby Tee — Washed Navy",
    href: "https://denimandarchives.com/products/not-your-average-baby-tee-washed-navy",
  },
  {
    id: "the-source-tee-rust-rose",
    catalogId: "the-source-tee-rust-rose",
    name: "The Source Tee",
    color: "Rust Rose",
    price: "$65.00",
    image: "/assets/design-01/image-the-source-tee-1.png",
    hoverImage: "/assets/design-02/image-31.png",
    hoverFit: "contain",
    alt: "The Source Tee — Rust Rose",
    href: "https://denimandarchives.com/products/the-source-tee-rust-rose",
  },
  {
    id: "the-source-tee-charcoal-smoke",
    catalogId: "the-source-tee-charcoal-smoke",
    name: "The Source Tee",
    color: "Charcoal Smoke",
    price: "$65.00",
    image: "/assets/design-01/image-the-source-tee-2.png",
    hoverImage: "/assets/design-02/image-23.png",
    hoverFit: "contain",
    alt: "The Source Tee — Charcoal Smoke",
    href: "https://denimandarchives.com/products/the-source-tee",
  },
];

export const D1_LOOK_ITEMS = [
  {
    id: "look-denim-vice",
    catalogId: "denim-and-vice-graphic-tshirt",
    caption: "Denim & Vice Graphic T-Shirt · $45.00",
    image: "/assets/design-01/dsc-442911.png",
    alt: "Model wearing Denim & Vice Graphic T-Shirt",
  },
  {
    id: "look-not-your-average-raglan",
    catalogId: "not-your-average-campaign-look",
    caption: "Not Your Average Campaign Look",
    image: "/assets/design-01/dsc-438411.png",
    alt: "Model wearing red and white Not Your Average campaign raglan top",
  },
] as const;

export const D1_CATEGORIES = [
  {
    id: "hoodies",
    eyebrow: "Shop category",
    title: "Hoodies",
    cta: "Shop now",
    image: "/assets/design-01/image-the-source-hoodie-1.png",
    alt: "The Source Hoodie in Olive Smoke",
    href: "#the-originals",
  },
  {
    id: "t-shirts",
    eyebrow: "Shop category",
    title: "T-Shirts",
    cta: "Shop now",
    image: "/assets/design-01/link.png",
    alt: "DNA Originals graphic t-shirt editorial look",
    href: "#more-originals",
  },
  {
    id: "femme",
    eyebrow: "Shop category",
    title: "Femme",
    cta: "Shop now",
    image: "/assets/design-01/image-not-your-average-baby-tee.png",
    alt: "Not Your Average Baby Tee in Washed Navy",
    href: "#more-originals",
  },
] as const;

export const D1_JOURNAL_ITEMS = [
  {
    id: "journal-01",
    caption: "01 / Personal style",
    image: "/assets/design-01/9-dsc-64611.png",
    alt: "DNA Originals community portrait — personal style",
    variant: "side-left" as const,
  },
  {
    id: "journal-02",
    caption: "02 / Individual expression",
    image: "/assets/design-01/dsc-438411.png",
    alt: "DNA Originals campaign portrait beside vintage convertible",
    variant: "center" as const,
  },
  {
    id: "journal-03",
    caption: "03 / expression",
    image: "/assets/design-01/dsc-064311.png",
    alt: "DNA Originals editorial duo portrait",
    variant: "side-right" as const,
  },
] as const;

export const D1_FOOTER_COLUMNS = [
  {
    id: "shop",
    heading: "Shop",
    links: [
      { label: "New arrivals", href: "#the-originals" },
      { label: "Collections", href: "#categories" },
      { label: "Shop all", href: "#more-originals" },
    ],
  },
  {
    id: "care",
    heading: "Customer care",
    links: [
      { label: "Contact", href: "#newsletter" },
      { label: "Shipping & returns", href: "https://denimandarchives.com/collections/dna-originals" },
      { label: "FAQs", href: "https://denimandarchives.com/collections/dna-originals" },
    ],
  },
  {
    id: "follow",
    heading: "Follow",
    links: [
      { label: "Instagram ↗", href: "https://www.instagram.com/" },
      { label: "Privacy", href: "https://denimandarchives.com/collections/dna-originals" },
      { label: "Terms", href: "https://denimandarchives.com/collections/dna-originals" },
    ],
  },
] as const;
