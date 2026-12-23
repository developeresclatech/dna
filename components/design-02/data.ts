/**
 * Verified product & editorial data for Design 02 (Figma frame 2:382).
 * Product names & prices cross-checked against https://denimandarchives.com/collections/dna-originals.
 */

export interface D2SwatchOption {
  label: string;
  hex: string;
  catalogId: string;
  image: string;
  hoverImage?: string;
}

export interface D2Product {
  id: string;
  catalogId: string;
  name: string;
  price: string;
  image: string;
  hoverImage?: string;
  swatches?: D2SwatchOption[];
  alt: string;
  href: string;
  heartIcon: string;
  addIcon: string;
  imageFit: "hoodie-brown" | "hoodie-cream" | "tee-charcoal" | "muscle-grain" | "tee-rose" | "tee-vice" | "tee-sacred" | "hoodie-azul" | "hoodie-black" | "tee-imprint" | "tee-habits";
}

export const D2_NAV_LINKS = [
  { label: "New In", href: "#latest-collection", hasChevron: false, dropdown: null },
  { label: "About", href: "#worn-your-way", hasChevron: false, dropdown: null },
  {
    label: "shop",
    href: "#original-tees",
    hasChevron: true,
    dropdown: [
      { label: "Latest Collection", href: "#latest-collection" },
      { label: "The Original Tees", href: "#original-tees" },
      { label: "The Original Hoodies", href: "#original-hoodies" },
      { label: "Graphic Essentials", href: "#graphic-essentials" },
    ],
  },
  {
    label: "collections",
    href: "#categories",
    hasChevron: true,
    dropdown: [
      { label: "T-Shirts", href: "#original-tees" },
      { label: "Hoodies", href: "#original-hoodies" },
      { label: "Graphic Essentials", href: "#graphic-essentials" },
      { label: "View All on Store ↗", href: "https://denimandarchives.com/collections/dna-originals" },
    ],
  },
] as const;

export const D2_ASSETS = {
  logoWhite: "/assets/design-02/4-white-dna-12.png",
  chevron: "/assets/design-02/vector.svg",
  iconSearch: "/assets/design-02/icon.svg",
  iconCart: "/assets/design-02/icon-1.svg",
  heroImage: "/assets/design-02/dsc-439412.png",
  bannerTees: "/assets/design-02/dsc-464412.png",
  bannerHoodies: "/assets/design-02/image-34.png",
  bannerGraphic: "/assets/design-02/dsc-452113.png",
  graphicSpotLeft: "/assets/design-02/v2/graphic-left-main.jpg",
  graphicSpotRight: "/assets/design-02/v2/graphic-right-card.jpg",
  newsletterBg: "/assets/design-02/v2/newsletter-bg.jpg",
} as const;

const HEART_A = "/assets/design-02/akar-icons-heart.svg";
const HEART_B = "/assets/design-02/akar-icons-heart-1.svg";
const HEART_C = "/assets/design-02/akar-icons-heart-2.svg";
const HEART_E = "/assets/design-02/akar-icons-heart-4.svg";

const ADD_1 = "/assets/design-02/group-19.svg";
const ADD_2 = "/assets/design-02/group-20.svg";
const ADD_3 = "/assets/design-02/group-21.svg";
const ADD_4 = "/assets/design-02/group-22.svg";
const ADD_5 = "/assets/design-02/group-23.svg";
const ADD_6 = "/assets/design-02/group-24.svg";
const ADD_7 = "/assets/design-02/group-25.svg";

export const D2_LATEST_COLLECTION: D2Product[] = [
  {
    id: "latest-overspray-hoodie",
    catalogId: "the-overspray-zip-hoodie-tobacco",
    name: "The Overspray Zip Up Hoodie - Tobacco Brown",
    price: "$75.00",
    image: "/assets/design-02/image-20.png",
    swatches: [
      {
        label: "Tobacco Brown",
        hex: "#5E3B37",
        catalogId: "the-overspray-zip-hoodie-tobacco",
        image: "/assets/design-02/image-20.png",
      },
    ],
    alt: "The Overspray Zip Up Hoodie in Tobacco Brown",
    href: "https://denimandarchives.com/products/brown-dna-zip-up-hoodie",
    heartIcon: HEART_A,
    addIcon: ADD_1,
    imageFit: "hoodie-brown",
  },
  {
    id: "latest-signature-cream",
    catalogId: "dna-signature-hoodie-cream",
    name: "DNA Signature Hoodie - Cream",
    price: "$65.00",
    image: "/assets/design-02/image-22.png",
    swatches: [
      {
        label: "Cream",
        hex: "#C2A57D",
        catalogId: "dna-signature-hoodie-cream",
        image: "/assets/design-02/image-22.png",
      },
      {
        label: "Black",
        hex: "#000000",
        catalogId: "dna-signature-hoodie-black",
        image: "/assets/design-02/image-37.png",
      },
    ],
    alt: "DNA Signature Hoodie in Cream",
    href: "https://denimandarchives.com/products/dna-signature-hoodie-1",
    heartIcon: HEART_B,
    addIcon: ADD_2,
    imageFit: "hoodie-cream",
  },
  {
    id: "latest-source-charcoal",
    catalogId: "the-source-tee-charcoal-smoke",
    name: "The Source Tee - Charcoal Smoke",
    price: "$65.00",
    image: "/assets/design-02/image-23.png",
    hoverImage: "/assets/design-01/image-the-source-tee-2.png",
    swatches: [
      {
        label: "Charcoal Smoke",
        hex: "#353432",
        catalogId: "the-source-tee-charcoal-smoke",
        image: "/assets/design-02/image-23.png",
        hoverImage: "/assets/design-01/image-the-source-tee-2.png",
      },
      {
        label: "Rust Rose",
        hex: "#744E64",
        catalogId: "the-source-tee-rust-rose",
        image: "/assets/design-02/image-31.png",
        hoverImage: "/assets/design-01/image-the-source-tee-1.png",
      },
      {
        label: "Astro Grey",
        hex: "#B0ACA7",
        catalogId: "the-source-tee-astro-grey",
        image: "/assets/design-01/image-the-source-tee.png",
        hoverImage: "/assets/design-01/image-the-source-tee-2.png",
      },
    ],
    alt: "The Source Tee in Charcoal Smoke",
    href: "https://denimandarchives.com/products/the-source-tee",
    heartIcon: HEART_A,
    addIcon: ADD_1,
    imageFit: "tee-charcoal",
  },
  {
    id: "latest-muscle-grain",
    catalogId: "the-source-muscle-tee-grain",
    name: "The Source Muscle Tee - Grain",
    price: "$45.00",
    image: "/assets/design-02/image-26.png",
    alt: "The Source Muscle Tee in Grain",
    href: "https://denimandarchives.com/products/dna-the-source-muscle-tee-beige",
    heartIcon: HEART_C,
    addIcon: ADD_3,
    imageFit: "muscle-grain",
  },
  {
    id: "latest-source-palo-azul",
    catalogId: "the-source-hoodie-palo-azul",
    name: "The Source Hoodie - Palo Azul",
    price: "$85.00",
    image: "/assets/design-02/image-35.png",
    hoverImage: "/assets/rar/palo-azul-front.jpg",
    alt: "The Source Hoodie in Palo Azul",
    href: "https://denimandarchives.com/products/core-hoodie",
    heartIcon: HEART_B,
    addIcon: ADD_5,
    imageFit: "hoodie-azul",
  },
];

export const D2_CATEGORIES = [
  {
    id: "t-shirts",
    title: "T-SHIRTS",
    image: "/assets/design-02/denimtshirtcampaign-79111.png",
    alt: "DNA Originals T-Shirts campaign portrait",
    href: "#original-tees",
  },
  {
    id: "hoodies",
    title: "HOODIES",
    image: "/assets/design-02/dsc-196012.png",
    alt: "DNA Originals Hoodies campaign portrait",
    href: "#original-hoodies",
  },
  {
    id: "graphic-essentials",
    title: "GRAPHIC ESSENTIALS",
    image: "/assets/design-02/dsc-275313.png",
    alt: "DNA Originals Graphic Essentials campaign portrait",
    href: "#graphic-essentials",
  },
] as const;

export const D2_ORIGINAL_TEES: D2Product[] = [
  {
    id: "tees-rust-rose",
    catalogId: "the-source-tee-rust-rose",
    name: "The Source Tee - Rust Rose",
    price: "$65.00",
    image: "/assets/design-02/image-31.png",
    hoverImage: "/assets/design-01/image-the-source-tee-1.png",
    alt: "The Source Tee in Rust Rose",
    href: "https://denimandarchives.com/products/the-source-tee-rust-rose",
    heartIcon: HEART_A,
    addIcon: ADD_4,
    imageFit: "tee-rose",
  },
  {
    id: "tees-denim-vice",
    catalogId: "denim-and-vice-graphic-tshirt",
    name: "Denim & Vice Graphic T-Shirt",
    price: "$45.00",
    image: "/assets/design-02/image-32.png",
    hoverImage: "/assets/design-01/dsc-442911.png",
    alt: "Denim & Vice Graphic T-Shirt",
    href: "https://denimandarchives.com/products/dna-denim-and-vice",
    heartIcon: HEART_B,
    addIcon: ADD_5,
    imageFit: "tee-vice",
  },
  {
    id: "tees-charcoal-smoke",
    catalogId: "the-source-tee-charcoal-smoke",
    name: "The Source Tee - Charcoal Smoke",
    price: "$65.00",
    image: "/assets/design-02/image-23.png",
    hoverImage: "/assets/design-01/image-the-source-tee-2.png",
    alt: "The Source Tee in Charcoal Smoke",
    href: "https://denimandarchives.com/products/the-source-tee",
    heartIcon: HEART_A,
    addIcon: ADD_4,
    imageFit: "tee-charcoal",
  },
  {
    id: "tees-sacred-stitch",
    catalogId: "dna-sacred-stitch-graphic-tshirt",
    name: "DNA Sacred Stitch Graphic T-Shirt",
    price: "$45.00",
    image: "/assets/design-02/image-33.png",
    alt: "DNA Sacred Stitch Graphic T-Shirt",
    href: "https://denimandarchives.com/products/dna-sacred-stitch",
    heartIcon: HEART_C,
    addIcon: ADD_6,
    imageFit: "tee-sacred",
  },
  {
    id: "tees-imprint-sulfur",
    catalogId: "the-imprint-tee-black-sulfur",
    name: "The Imprint Tee - Black Sulfur",
    price: "$45.00",
    image: "/assets/design-02/image-39.png",
    alt: "The Imprint Tee in Black Sulfur",
    href: "https://denimandarchives.com/products/dna-theimprintteeblacksulfur",
    heartIcon: HEART_A,
    addIcon: ADD_4,
    imageFit: "tee-imprint",
  },
];

export const D2_ORIGINAL_HOODIES: D2Product[] = [
  {
    id: "hoodies-overspray",
    catalogId: "the-overspray-zip-hoodie-tobacco",
    name: "The Overspray Zip Up Hoodie - Tobacco Brown",
    price: "$75.00",
    image: "/assets/design-02/image-20.png",
    alt: "The Overspray Zip Up Hoodie in Tobacco Brown",
    href: "https://denimandarchives.com/products/brown-dna-zip-up-hoodie",
    heartIcon: HEART_A,
    addIcon: ADD_4,
    imageFit: "hoodie-brown",
  },
  {
    id: "hoodies-signature-cream",
    catalogId: "dna-signature-hoodie-cream",
    name: "DNA Signature Hoodie - Cream",
    price: "$65.00",
    image: "/assets/design-02/image-22.png",
    alt: "DNA Signature Hoodie in Cream",
    href: "https://denimandarchives.com/products/dna-signature-hoodie-1",
    heartIcon: HEART_B,
    addIcon: ADD_5,
    imageFit: "hoodie-cream",
  },
  {
    id: "hoodies-palo-azul",
    catalogId: "the-source-hoodie-palo-azul",
    name: "The Source Hoodie - Palo Azul",
    price: "$85.00",
    image: "/assets/design-02/image-35.png",
    hoverImage: "/assets/rar/palo-azul-front.jpg",
    alt: "The Source Hoodie in Palo Azul",
    href: "https://denimandarchives.com/products/core-hoodie",
    heartIcon: HEART_B,
    addIcon: ADD_5,
    imageFit: "hoodie-azul",
  },
  {
    id: "hoodies-signature-black",
    catalogId: "dna-signature-hoodie-black",
    name: "DNA Signature Hoodie - Black",
    price: "$65.00",
    image: "/assets/design-02/image-37.png",
    alt: "DNA Signature Hoodie in Black",
    href: "https://denimandarchives.com/products/dna-signature-hoodie-in-black",
    heartIcon: HEART_E,
    addIcon: ADD_7,
    imageFit: "hoodie-black",
  },
];

export const D2_GRAPHIC_ESSENTIALS: D2Product[] = [
  {
    id: "graphic-imprint-sulfur",
    catalogId: "the-imprint-tee-black-sulfur",
    name: "The Imprint Tee - Black Sulfur",
    price: "$45.00",
    image: "/assets/design-02/image-39.png",
    alt: "The Imprint Tee in Black Sulfur",
    href: "https://denimandarchives.com/products/dna-theimprintteeblacksulfur",
    heartIcon: HEART_A,
    addIcon: ADD_4,
    imageFit: "tee-imprint",
  },
  {
    id: "graphic-old-habits",
    catalogId: "old-habits-graphic-tshirt",
    name: 'Denim & Archives "Old Habits" Graphic T-Shirt',
    price: "$45.00",
    image: "/assets/design-02/image-41.png",
    alt: 'Denim & Archives "Old Habits" Graphic T-Shirt',
    href: "https://denimandarchives.com/products/old-habits",
    heartIcon: HEART_B,
    addIcon: ADD_5,
    imageFit: "tee-habits",
  },
  {
    id: "graphic-rust-rose",
    catalogId: "the-source-tee-rust-rose",
    name: "The Source Tee - Rust Rose",
    price: "$65.00",
    image: "/assets/design-02/image-31.png",
    hoverImage: "/assets/design-01/image-the-source-tee-1.png",
    alt: "The Source Tee in Rust Rose",
    href: "https://denimandarchives.com/products/the-source-tee-rust-rose",
    heartIcon: HEART_A,
    addIcon: ADD_4,
    imageFit: "tee-rose",
  },
  {
    id: "graphic-sacred-stitch",
    catalogId: "dna-sacred-stitch-graphic-tshirt",
    name: "DNA Sacred Stitch Graphic T-Shirt",
    price: "$45.00",
    image: "/assets/design-02/image-33.png",
    alt: "DNA Sacred Stitch Graphic T-Shirt",
    href: "https://denimandarchives.com/products/dna-sacred-stitch",
    heartIcon: HEART_C,
    addIcon: ADD_6,
    imageFit: "tee-sacred",
  },
  {
    id: "graphic-denim-vice",
    catalogId: "denim-and-vice-graphic-tshirt",
    name: "Denim & Vice Graphic T-Shirt",
    price: "$45.00",
    image: "/assets/design-02/image-32.png",
    hoverImage: "/assets/design-01/dsc-442911.png",
    alt: "Denim & Vice Graphic T-Shirt",
    href: "https://denimandarchives.com/products/dna-denim-and-vice",
    heartIcon: HEART_B,
    addIcon: ADD_5,
    imageFit: "tee-vice",
  },
];

export interface D2GraphicSlide {
  id: string;
  image: string;
  alt: string;
  pieceImage: string;
  pieceAlt: string;
  pieceFit: "cover" | "contain";
  verticalLabel: string;
  copy: string;
  price: string;
  catalogId: string;
}

export const D2_GRAPHIC_SLIDES: readonly D2GraphicSlide[] = [
  {
    id: "slide-1",
    image: "/assets/design-02/v2/graphic-left-main.jpg",
    alt: "Model in vintage convertible wearing Not Your Average Thrift T-Shirt",
    pieceImage: "/assets/design-02/v2/graphic-right-card.jpg",
    pieceAlt: "Denim & Vice Not Your Average Thrift Graphic T-Shirt",
    pieceFit: "cover",
    verticalLabel: "NOT YOUR AVERAGE THRIFT TEE",
    copy: "Bold artwork meets a relaxed, everyday silhouette.",
    price: "$45.00",
    catalogId: "denim-and-vice-graphic-tshirt",
  },
  {
    id: "slide-2",
    image: "/assets/design-02/dsc-464412.png",
    alt: "DNA Originals campaign showcase beside garment rack",
    pieceImage: "/assets/design-01/image-the-source-tee-2.png",
    pieceAlt: "The Source Tee in Charcoal Smoke — helix back graphic",
    pieceFit: "cover",
    verticalLabel: "THE SOURCE TEE · CHARCOAL",
    copy: "Sun-faded heavyweight jersey finished with our helical emblem.",
    price: "$65.00",
    catalogId: "the-source-tee-charcoal-smoke",
  },
  {
    id: "slide-3",
    image: "/assets/design-02/v2/gallery-1.jpg",
    alt: "Layered Source Hoodie in Palo Azul with work jacket",
    pieceImage: "/assets/rar/palo-azul-front.jpg",
    pieceAlt: "The Source Hoodie in Palo Azul on model",
    pieceFit: "cover",
    verticalLabel: "THE SOURCE HOODIE · PALO AZUL",
    copy: "Vintage-washed heavyweight fleece with tonal chest and sleeve print.",
    price: "$85.00",
    catalogId: "the-source-hoodie-palo-azul",
  },
  {
    id: "slide-4",
    image: "/assets/design-01/dsc-16041.png",
    alt: "Not Your Average Baby Tee in Washed Navy styled with indigo denim",
    pieceImage: "/assets/rar/baby-tee-navy-studio-front.jpg",
    pieceAlt: "Not Your Average Baby Tee in Washed Navy",
    pieceFit: "cover",
    verticalLabel: "NOT YOUR AVERAGE BABY TEE",
    copy: "Contoured washed navy cotton tee with minimalist chest mark.",
    price: "$38.00",
    catalogId: "not-your-average-baby-tee-navy",
  },
  {
    id: "slide-5",
    image: "/assets/design-02/v2/gallery-2.jpg",
    alt: "Editorial lookbook featuring DNA Signature Hoodie in Black",
    pieceImage: "/assets/design-02/image-37.png",
    pieceAlt: "DNA Signature Hoodie in Black studio view",
    pieceFit: "contain",
    verticalLabel: "DNA SIGNATURE HOODIE · BLACK",
    copy: "Jet-black heavyweight fleece anchored by crisp D/A chest lettering.",
    price: "$65.00",
    catalogId: "dna-signature-hoodie-black",
  },
  {
    id: "slide-6",
    image: "/assets/design-02/dsc-452113.png",
    alt: "DNA Originals duo campaign beside vintage car",
    pieceImage: "/assets/design-01/image-the-source-tee-1.png",
    pieceAlt: "The Source Tee in Rust Rose on model",
    pieceFit: "cover",
    verticalLabel: "THE SOURCE TEE · RUST ROSE",
    copy: "Distressed garment-dyed Rust Rose tee with subtle front branding.",
    price: "$65.00",
    catalogId: "the-source-tee-rust-rose",
  },
];

export const D2_WORN_GALLERY = [
  {
    id: "worn-1",
    image: "/assets/design-02/v2/gallery-1.jpg",
    alt: "Layered Source Hoodie with jacket and trucker cap",
    tier: "outer" as const,
    catalogId: "the-source-hoodie-palo-azul",
  },
  {
    id: "worn-2",
    image: "/assets/design-02/v2/gallery-2.jpg",
    alt: "DNA Signature Hoodie in Black editorial look",
    tier: "mid" as const,
    catalogId: "dna-signature-hoodie-black",
  },
  {
    id: "worn-3",
    image: "/assets/design-02/v2/gallery-3.jpg",
    alt: "Graphic sleeveless DNA top paired with washed denim",
    tier: "inner" as const,
    catalogId: "the-source-muscle-tee-grain",
  },
  {
    id: "worn-4",
    image: "/assets/design-02/v2/gallery-4-center.jpg",
    alt: "DNA Originals graphic tee styled with vinyl records",
    tier: "center" as const,
    catalogId: "denim-and-vice-graphic-tshirt",
  },
  {
    id: "worn-5",
    image: "/assets/design-02/v2/gallery-5.jpg",
    alt: "DNA Baby Tee in Soft Rose paired with indigo jeans",
    tier: "inner" as const,
    catalogId: "not-your-average-baby-tee-navy",
  },
  {
    id: "worn-6",
    image: "/assets/design-02/v2/gallery-6.jpg",
    alt: "Not Your Average red raglan top beside vintage convertible",
    tier: "mid" as const,
    catalogId: "not-your-average-campaign-look",
  },
  {
    id: "worn-7",
    image: "/assets/design-02/v2/gallery-7.jpg",
    alt: "DNA Originals stitch sets studio duo portrait",
    tier: "outer" as const,
    catalogId: "dna-stitch-dunk-short-cement",
  },
] as const;

export const D2_JOURNAL_ITEMS = [
  {
    id: "d2-journal-01",
    caption: "01 / Personal style",
    image: "/assets/design-02/9-dsc-64611.png",
    alt: "DNA Originals community portrait — personal style",
    variant: "side-left" as const,
  },
  {
    id: "d2-journal-02",
    caption: "02 / Individual expression",
    image: "/assets/design-02/dsc-438411.png",
    alt: "DNA Originals campaign portrait beside vintage convertible",
    variant: "center" as const,
  },
  {
    id: "d2-journal-03",
    caption: "03 / expression",
    image: "/assets/design-02/dsc-064311.png",
    alt: "DNA Originals editorial duo portrait",
    variant: "side-right" as const,
  },
] as const;

export const D2_FOOTER_COLUMNS = [
  {
    id: "shop",
    heading: "Shop",
    links: [
      { label: "New arrivals", href: "#latest-collection" },
      { label: "Collections", href: "#categories" },
      { label: "Shop all", href: "#graphic-essentials" },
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
