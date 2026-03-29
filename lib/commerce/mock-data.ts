import { siteAssets } from "@/lib/assets/asset-map";
import type {
  AccountLandingData,
  Brand,
  Cart,
  CartPageData,
  CheckoutSummary,
  Collection,
  CommerceSupportItem,
  HomeCollectionHighlight,
  HomeHero,
  HomeQuickEntry,
  HomeSupportTeaser,
  HomeTrustItem,
  ProductDetail,
  ProductSummary,
  StoreLocation
} from "@/lib/commerce/types";

type ProductAssetSet = {
  card: { src: string; alt: string };
  gallery: Array<{ src: string; alt: string }>;
  viewerPoster?: { src: string; alt: string };
};

const productCardRotation = siteAssets.catalog.productCardRotation;
const productAssetRotation: ProductAssetSet[] = [
  siteAssets.products.flagship,
  siteAssets.products.alternateA,
  siteAssets.products.alternateB
];
const productCardImageOverrides: Partial<Record<string, string>> = {
  "umarex-glock-17-gen5-gbb": "/assets/UMX-G17G5-BLK-thumb.webp",
  "tokyo-marui-hi-capa-51-gbb": "/assets/Tokyo%20Marui%20Hi-Capa%205.1%20GBB.webp"
};
const productViewerModelMap = {
  "umarex-glock-17-gen5-gbb": {
    idSuffix: "viewer-primary",
    label: "3D preview",
    modelUrl: "/assets/UMX-G17G5-BLK.glb"
  },
  "tokyo-marui-hi-capa-51-gbb": {
    idSuffix: "viewer-primary",
    label: "3D preview",
    modelUrl: "/assets/Tokyo_Marui_Hi_Capa.glb"
  },
  "vfc-avalon-saber-aeg-rifle": {
    idSuffix: "viewer-primary",
    label: "3D preview",
    modelUrl: "/assets/3d_gun.glb"
  }
} as const;

const baseCatalogProducts: Array<Omit<ProductSummary, "image">> = [
  {
    id: "p1",
    slug: "umarex-glock-17-gen5-gbb",
    sku: "UMX-G17G5-BLK",
    name: "Umarex Glock 17 Gen5 GBB",
    brand: "Umarex",
    category: "Airsoft Replicas",
    subcategory: "GBB Pistols",
    price: 10950,
    badge: "Flagship",
    stockLabel: "In stock",
    availability: "In stock",
    shortDescription:
      "Licensed sidearm platform with premium fit, clean recoil cycle, and collector appeal.",
    searchTerms: ["glock", "sidearm", "gas blowback", "pistol"],
    collectionSlugs: ["airsoft-replicas"],
    sortRank: 1
  },
  {
    id: "p2",
    slug: "tokyo-marui-hi-capa-51-gbb",
    sku: "TM-HICAPA51-BK",
    name: "Tokyo Marui Hi-Capa 5.1 GBB",
    brand: "Tokyo Marui",
    category: "Airsoft Replicas",
    subcategory: "GBB Pistols",
    price: 12490,
    badge: "Popular",
    stockLabel: "Ready to ship",
    availability: "In stock",
    shortDescription:
      "A proven gas pistol platform for players who want upgrade support and dependable cycling.",
    searchTerms: ["hi capa", "competition pistol", "gas pistol", "marui"],
    collectionSlugs: ["airsoft-replicas"],
    sortRank: 2
  },
  {
    id: "p3",
    slug: "vfc-avalon-saber-aeg-rifle",
    sku: "VFC-AVLN-SABER",
    name: "VFC Avalon Saber AEG Rifle",
    brand: "VFC",
    category: "Airsoft Replicas",
    subcategory: "AEG Rifles",
    price: 23500,
    badge: "Featured",
    stockLabel: "Pickup available",
    availability: "Pickup available",
    shortDescription:
      "Premium AEG platform with strong externals and a solid base for tuning or field use.",
    searchTerms: ["m4", "aeg", "rifle", "avalon"],
    collectionSlugs: ["airsoft-replicas", "upgraded-builds"],
    sortRank: 3
  },
  {
    id: "p4",
    slug: "ec-mk18-ebb-rifle",
    sku: "EC-MK18-EBB",
    name: "E&C MK18 EBB Rifle",
    brand: "E&C",
    category: "Airsoft Replicas",
    subcategory: "EBB Rifles",
    price: 18990,
    badge: "New",
    stockLabel: "Limited stock",
    availability: "Limited stock",
    shortDescription:
      "Recoil-style EBB rifle for players who want a more tactile shooting presentation.",
    searchTerms: ["ebb", "mk18", "carbine", "electric blowback"],
    collectionSlugs: ["airsoft-replicas"],
    sortRank: 4
  },
  {
    id: "p5",
    slug: "silverback-tac41-sniper-rifle",
    sku: "SVB-TAC41-BLK",
    name: "Silverback TAC-41 Sniper Rifle",
    brand: "Silverback",
    category: "Airsoft Replicas",
    subcategory: "Sniper Rifles",
    price: 27990,
    badge: "Precision",
    stockLabel: "Pre-order",
    availability: "Pre-order",
    shortDescription:
      "High-interest sniper platform aimed at long-range builds and precision-focused loadouts.",
    searchTerms: ["sniper", "bolt action", "precision", "tac 41"],
    collectionSlugs: ["airsoft-replicas"],
    sortRank: 5
  },
  {
    id: "p6",
    slug: "vfc-m4-upgraded-build",
    sku: "VFC-M4-UPG-BLD",
    name: "VFC M4 Upgraded Build",
    brand: "VFC",
    category: "Upgraded Builds",
    subcategory: "AEG Rifles",
    price: 28490,
    badge: "Upgraded",
    stockLabel: "Pickup available",
    availability: "Pickup available",
    shortDescription:
      "Curated upgraded rifle build with premium internals and a ready-to-field setup.",
    searchTerms: ["upgraded build", "custom aeg", "tuned rifle", "m4"],
    collectionSlugs: ["upgraded-builds", "airsoft-replicas"],
    sortRank: 6
  },
  {
    id: "p7",
    slug: "pts-epm1-aeg-magazine",
    sku: "PTS-EPM1-250",
    name: "PTS EPM1 AEG Magazine",
    brand: "PTS",
    category: "Parts & Accessories",
    subcategory: "Magazines",
    price: 2390,
    badge: "Essential",
    stockLabel: "In stock",
    availability: "In stock",
    shortDescription:
      "High-capacity performance magazine for AEG users who want reliable feeding under pressure.",
    searchTerms: ["magazine", "aeg mag", "pts", "spare mag"],
    collectionSlugs: ["parts-accessories"],
    sortRank: 7
  },
  {
    id: "p8",
    slug: "guarder-reinforced-gear-set",
    sku: "GRD-GEAR-18-1",
    name: "Guarder Reinforced Gear Set",
    brand: "Guarder",
    category: "Parts & Accessories",
    subcategory: "Internal Parts",
    price: 3290,
    badge: "Workshop",
    stockLabel: "Ready to ship",
    availability: "In stock",
    shortDescription:
      "Internal upgrade component aimed at stronger cycle durability and rebuild projects.",
    searchTerms: ["gear set", "internal parts", "upgrade", "gearbox"],
    collectionSlugs: ["parts-accessories"],
    sortRank: 8
  },
  {
    id: "p9",
    slug: "vector-optics-maverick-red-dot",
    sku: "VO-MVRK-RD",
    name: "Vector Optics Maverick Red Dot",
    brand: "Vector Optics",
    category: "Parts & Accessories",
    subcategory: "Optics",
    price: 4590,
    badge: "Popular",
    stockLabel: "Pickup available",
    availability: "Pickup available",
    shortDescription:
      "Compact optic option for rifle builds that need a clean sight picture and reliable mounting.",
    searchTerms: ["red dot", "optic", "sight", "maverick"],
    collectionSlugs: ["parts-accessories"],
    sortRank: 9
  },
  {
    id: "p10",
    slug: "mechanix-original-gloves",
    sku: "MX-ORG-GLV-BLK",
    name: "Mechanix Original Gloves",
    brand: "Mechanix",
    category: "Gear & Protection",
    subcategory: "Gloves",
    price: 1790,
    badge: "Field gear",
    stockLabel: "In stock",
    availability: "In stock",
    shortDescription:
      "Trusted glove option for range days, reload drills, and field protection.",
    searchTerms: ["gloves", "hand protection", "mechanix", "gear"],
    collectionSlugs: ["gear-protection"],
    sortRank: 10
  },
  {
    id: "p11",
    slug: "pyramex-i-force-goggles",
    sku: "PYR-IFORCE-CLR",
    name: "Pyramex I-Force Goggles",
    brand: "Pyramex",
    category: "Gear & Protection",
    subcategory: "Goggles and Masks",
    price: 1490,
    badge: "Safety",
    stockLabel: "Ready to ship",
    availability: "In stock",
    shortDescription:
      "Low-profile eye protection shell suited for players who want dependable anti-fog coverage.",
    searchTerms: ["goggles", "eye protection", "mask", "safety"],
    collectionSlugs: ["gear-protection"],
    sortRank: 11
  },
  {
    id: "p12",
    slug: "gg-025g-precision-bbs",
    sku: "GG-BBS-025-4K",
    name: "G&G 0.25g Precision BBs",
    brand: "G&G",
    category: "BBs, Gas & Consumables",
    subcategory: "BBs",
    price: 690,
    badge: "Consumable",
    stockLabel: "In stock",
    availability: "In stock",
    shortDescription:
      "Reliable precision BBs for regular game days and zero-fuss replenishment.",
    searchTerms: ["bbs", "ammo", "consumable", "0.25g"],
    collectionSlugs: ["bbs-gas-consumables"],
    sortRank: 12
  },
  {
    id: "p13",
    slug: "puff-dino-green-gas",
    sku: "PD-GAS-14KG",
    name: "Puff Dino Green Gas",
    brand: "Puff Dino",
    category: "BBs, Gas & Consumables",
    subcategory: "Gas",
    price: 790,
    badge: "Restock",
    stockLabel: "Limited stock",
    availability: "Limited stock",
    shortDescription:
      "A common sidearm and rifle consumable kept easy to find for repeat buyers.",
    searchTerms: ["green gas", "consumable", "gas", "restock"],
    collectionSlugs: ["bbs-gas-consumables"],
    sortRank: 13
  }
];

export const catalogProducts: ProductSummary[] = baseCatalogProducts.map(
  (product, index) => ({
    ...product,
    image:
      productCardImageOverrides[product.slug] ??
      productCardRotation[index % productCardRotation.length].src,
    supports3d: product.slug in productViewerModelMap
  })
);

export const featuredProducts: ProductSummary[] = catalogProducts.filter((product) =>
  ["Flagship", "New", "Upgraded"].includes(product.badge ?? "")
);

export const productDetails: ProductDetail[] = catalogProducts.map((product, index) => {
  const assetSet = productAssetRotation[index % productAssetRotation.length];
  const viewerPoster = assetSet.viewerPoster ?? assetSet.gallery[0];
  const viewerConfig =
    productViewerModelMap[product.slug as keyof typeof productViewerModelMap];

  return {
    ...product,
    description:
      "A premium mock product entry used to scaffold the storefront shell while live WooCommerce adapters are still pending.",
    specs: [
      { label: "Category", value: product.category },
      { label: "Type", value: product.subcategory },
      { label: "Brand", value: product.brand },
      { label: "SKU", value: product.sku }
    ],
    compatibility: [
      "Compatibility notes can later be sourced from WooCommerce attributes or dedicated product metafields.",
      "This mock entry keeps the PDP schema stable while richer product data is prepared."
    ],
    supports3d: Boolean(viewerConfig),
    modelPoster: assetSet.viewerPoster?.src ?? assetSet.gallery[0].src,
    mediaGallery: [
      {
        id: `${product.id}-image-1`,
        kind: "image",
        label: "Primary view",
        src: assetSet.gallery[0].src,
        alt: `${product.name} primary product photo`
      },
      {
        id: `${product.id}-image-2`,
        kind: "image",
        label: "Detail view",
        src: assetSet.gallery[1].src,
        alt: `${product.name} detailed angle`
      },
      {
        id: `${product.id}-image-3`,
        kind: "image",
        label: "In-use view",
        src: assetSet.gallery[2].src,
        alt: `${product.name} contextual view`
      },
      ...(viewerConfig
        ? [
            {
              id: `${product.id}-${viewerConfig.idSuffix}`,
              kind: "viewer3d" as const,
              label: viewerConfig.label,
              poster: viewerPoster.src,
              posterAlt: `${product.name} ${viewerConfig.label.toLowerCase()} poster`,
              modelUrl: viewerConfig.modelUrl
            }
          ]
        : [])
    ],
    trustItems: [
      {
        title: "Shipping and pickup",
        description:
          "Metro Manila delivery and branch pickup messaging stay close to the purchase path without promising branch-level stock accuracy."
      },
      {
        title: "Support and service",
        description:
          "Use support and store contact routes for compatibility questions, service checks, and pre-purchase guidance."
      },
      {
        title: "Warranty and policy",
        description:
          "Policy language is scaffolded here so compliance-sensitive messaging can move to configurable content later."
      }
    ],
    purchaseNotes: [
      {
        label: "Availability",
        value: product.availability
      },
      {
        label: "Pickup",
        value: "Store pickup messaging pending live backend confirmation"
      },
      {
        label: "SKU",
        value: product.sku
      }
    ],
    pickupMessage:
      "Pickup options are surfaced outside the viewer and can later reflect store-specific availability when the backend supports it.",
    shippingMessage:
      "Shipping estimates, branch pickup, and payment options remain part of the purchase box and trust area, never the 3D media module.",
    supportMessage:
      "Use support content and store contact paths for fit, compatibility, and service questions.",
    breadcrumbCollectionSlug: product.collectionSlugs[0] ?? "airsoft-replicas"
  };
});

export const collections: Collection[] = [
  {
    slug: "airsoft-replicas",
    name: "Airsoft Replicas",
    description: "AEGs, EBBs, gas pistols, and precision platforms from trusted brands.",
    intro:
      "The core replica collection keeps long-tail platform discovery intact while cleaning up how power users move into product detail and cart.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Collections", href: "/collections" },
      { label: "Airsoft Replicas", href: "/collections/airsoft-replicas" }
    ],
    filterDefinitions: [
      { id: "subcategory", label: "Platform" },
      { id: "brand", label: "Brand" },
      { id: "availability", label: "Availability" }
    ],
    defaultSort: "featured"
  },
  {
    slug: "upgraded-builds",
    name: "Upgraded Builds",
    description: "Curated tuned platforms for shoppers who want a faster route to premium setups.",
    intro:
      "Use this collection for upgraded guns, tuned internals, and more premium feature merchandising without sacrificing dense card layouts.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Collections", href: "/collections" },
      { label: "Upgraded Builds", href: "/collections/upgraded-builds" }
    ],
    filterDefinitions: [
      { id: "subcategory", label: "Platform" },
      { id: "brand", label: "Brand" },
      { id: "availability", label: "Availability" }
    ],
    defaultSort: "featured"
  },
  {
    slug: "parts-accessories",
    name: "Parts & Accessories",
    description: "Magazines, internals, optics, chargers, and other essential accessory paths.",
    intro:
      "This collection keeps parts shoppers moving quickly while preserving the enthusiast habit of drilling into specific subcategories.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Collections", href: "/collections" },
      { label: "Parts & Accessories", href: "/collections/parts-accessories" }
    ],
    filterDefinitions: [
      { id: "subcategory", label: "Type" },
      { id: "brand", label: "Brand" },
      { id: "availability", label: "Availability" }
    ],
    defaultSort: "featured"
  },
  {
    slug: "gear-protection",
    name: "Gear & Protection",
    description: "Apparel, gloves, protective eyewear, and support gear for field-ready loadouts.",
    intro:
      "Safety and gear categories need to stay easy to browse from mobile, especially for first-time or restocking customers.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Collections", href: "/collections" },
      { label: "Gear & Protection", href: "/collections/gear-protection" }
    ],
    filterDefinitions: [
      { id: "subcategory", label: "Type" },
      { id: "brand", label: "Brand" },
      { id: "availability", label: "Availability" }
    ],
    defaultSort: "featured"
  },
  {
    slug: "bbs-gas-consumables",
    name: "BBs, Gas & Consumables",
    description: "Frequent-purchase consumables that should stay easy to filter and reorder.",
    intro:
      "Consumables are a speed-oriented browsing path, so this collection emphasizes clarity, density, and repeat-purchase findability.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Collections", href: "/collections" },
      { label: "BBs, Gas & Consumables", href: "/collections/bbs-gas-consumables" }
    ],
    filterDefinitions: [
      { id: "subcategory", label: "Type" },
      { id: "brand", label: "Brand" },
      { id: "availability", label: "Availability" }
    ],
    defaultSort: "featured"
  }
];

export const brands: Brand[] = [
  {
    slug: "umarex",
    name: "Umarex",
    description: "Licensed replicas and enthusiast-focused sidearms.",
    heroCopy:
      "A brand shell for future brand-specific merchandising, FAQs, and availability callouts."
  },
  {
    slug: "vfc",
    name: "VFC",
    description: "Premium AEG and GBB platforms with strong upgrade appeal.",
    heroCopy:
      "Reserved for future brand templates while the MVP focuses on core collection and PDP flows."
  }
];

export const stores: StoreLocation[] = [
  {
    slug: "makati-flagship",
    name: "Makati Flagship",
    address: "Makati Cinema Square, Chino Roces Ave, Makati, Metro Manila",
    hours: ["Mon-Sat: 10:00-19:00", "Sun: 11:00-17:00"],
    phone: "+63 2 8123 4567",
    services: ["In-store pickup", "Tech service", "Starter consultations"],
    landmark: "Inside Makati Cinema Square",
    mapUrl: "https://maps.google.com/?q=Makati+Cinema+Square+Airsoft+Shop",
    heroImage: {
      src: siteAssets.stores.manilaFlagship.card.src,
      alt: siteAssets.stores.manilaFlagship.card.alt
    },
    gallery: siteAssets.stores.manilaFlagship.gallery.map((image) => ({
      src: image.src,
      alt: image.alt
    }))
  },
  {
    slug: "quezon-city-branch",
    name: "Quezon City Branch",
    address: "Farmers Plaza, Cubao, Quezon City, Metro Manila",
    hours: ["Mon-Sat: 10:00-19:00", "Sun: Closed"],
    phone: "+63 2 8555 1122",
    services: ["In-store pickup", "Parts sourcing", "Warranty drop-off"],
    landmark: "Across from MRT Cubao / inside Farmers Plaza",
    mapUrl: "https://maps.google.com/?q=Farmers+Plaza+Cubao+Airsoft+Store",
    heroImage: {
      src: siteAssets.stores.quezonCityBranch.card.src,
      alt: siteAssets.stores.quezonCityBranch.card.alt
    },
    gallery: siteAssets.stores.quezonCityBranch.gallery.map((image) => ({
      src: image.src,
      alt: image.alt
    }))
  }
];

export const mockCart: Cart = {
  lines: [
    {
      id: "line-1",
      product: catalogProducts[0],
      quantity: 1
    },
    {
      id: "line-2",
      product: catalogProducts[5],
      quantity: 1
    }
  ],
  subtotal: 39440,
  totalQuantity: 2,
  shippingLabel: "Shipping options calculated at checkout",
  pickupLabel: "Store pickup messaging will be confirmed against backend capabilities",
  estimatedTotalLabel: "Taxes and final delivery charges are confirmed in checkout."
};

export const mockCheckout: CheckoutSummary = {
  lineItems: mockCart.lines,
  subtotal: mockCart.subtotal,
  shippingEstimate: "Metro Manila delivery estimate: 2-4 business days",
  paymentOptions: ["Cash on delivery", "Bank transfer", "Card gateway placeholder"],
  addressFields: [
    "Full name",
    "Mobile number",
    "Email address",
    "Street address",
    "City / Province",
    "Postal code"
  ],
  shippingOptions: [
    "Standard delivery",
    "Express metro delivery",
    "Branch pickup handoff"
  ],
  pickupOptions: [
    "Makati Flagship pickup",
    "Quezon City Branch pickup",
    "Contact support for availability confirmation"
  ],
  estimatedTotalLabel: "Final total updates after shipping method and payment confirmation."
};

export const commerceSupportItems: CommerceSupportItem[] = [
  {
    title: "Shipping and pickup help",
    description:
      "Keep delivery timing, branch pickup, and stock-confirmation guidance visible around the purchase path.",
    href: "/support/shipping",
    hrefLabel: "Review shipping info"
  },
  {
    title: "Policy and warranty guidance",
    description:
      "Surface policy content clearly so return, support, and warranty expectations are easy to review before checkout.",
    href: "/support/faq",
    hrefLabel: "Read FAQs"
  },
  {
    title: "Talk to the shop",
    description:
      "Use support and store contact routes for compatibility checks, pickup coordination, or service concerns.",
    href: "/support/contact",
    hrefLabel: "Contact support"
  }
];

export const mockCartPageData: CartPageData = {
  cart: mockCart,
  supportItems: commerceSupportItems
};

export const mockAccountLandingData: AccountLandingData = {
  welcomeTitle: "Your account hub",
  welcomeDescription:
    "This shell reserves space for sign-in, order history, saved details, and pickup-aware support workflows while the live customer endpoints are prepared.",
  shortcuts: [
    {
      title: "Order history",
      description: "Track recent orders, reorder essentials, and follow checkout follow-ups here.",
      href: "/account"
    },
    {
      title: "Saved details",
      description: "Addresses, contact details, and payment preferences can be surfaced here later.",
      href: "/checkout"
    },
    {
      title: "Support and service",
      description: "Reach support, warranty, and store service pathways without leaving the account area.",
      href: "/support/contact"
    }
  ],
  supportItems: commerceSupportItems
};

export const homeHero: HomeHero = {
  eyebrow: "Premium tactical retail",
  title: "Flagship discovery built for enthusiasts who want speed and confidence.",
  description:
    "Browse replicas, upgraded builds, gear, and trusted store services through a premium mobile-first homepage that stays fast even when richer media is unavailable.",
  primaryAction: {
    href: "/collections/airsoft-replicas",
    label: "Browse replicas"
  },
  secondaryAction: {
    href: "/stores",
    label: "Visit stores"
  },
  stats: [
    {
      value: "1,600+",
      label: "catalog SKUs preserved in the migration plan"
    },
    {
      value: "2",
      label: "store locations featured in the MVP shell"
    },
    {
      value: "PHP",
      label: "pricing context retained across discovery flows"
    }
  ],
  media: {
    posterImage: siteAssets.hero.primaryBanner.src,
    posterAlt: siteAssets.hero.primaryBanner.alt,
    eyebrow: "Poster-first hero media",
    kicker: "Interactive preview is optional and never blocks discovery.",
    availabilityNote: "GLB hero media can replace this poster when production-ready assets arrive.",
    supports3d: true,
    enhancementLabel: "Open interactive preview",
    enhancementDescription:
      "Loads an optional 3D-ready presentation shell only when the user opts in."
  }
};

export const homeQuickEntries: HomeQuickEntry[] = [
  {
    href: "/collections/airsoft-replicas",
    label: "Shop by category",
    eyebrow: "Discovery",
    description: "Start with the most-searched replica platforms and broad shopping categories."
  },
  {
    href: "/brands",
    label: "Shop by brand",
    eyebrow: "Brands",
    description: "Jump straight into the manufacturers enthusiasts already know."
  },
  {
    href: "/search?q=new",
    label: "New arrivals",
    eyebrow: "Fresh stock",
    description: "Surface the latest launches and restocks without digging through dense menus."
  },
  {
    href: "/collections/upgraded-builds",
    label: "Upgraded builds",
    eyebrow: "Featured path",
    description: "Reserve this tile for tuned or curated performance-ready builds."
  },
  {
    href: "/collections/gear-protection",
    label: "Gear and protection",
    eyebrow: "Essentials",
    description: "Masks, gloves, apparel, and support gear remain one tap away."
  },
  {
    href: "/stores",
    label: "Store locator",
    eyebrow: "Omnichannel",
    description: "Show nearby pickup, service, and directions early in the journey."
  }
];

export const homeTrustItems: HomeTrustItem[] = [
  {
    value: "Established",
    label: "local store confidence",
    detail: "Physical branch presence is visible from the homepage instead of buried in utility links."
  },
  {
    value: "Pickup + delivery",
    label: "clear fulfillment paths",
    detail: "Shipping, pickup, and support reassurance stay close to major category entry points."
  },
  {
    value: "Service aware",
    label: "support and warranty messaging",
    detail: "Trust content is scaffolded into discovery flows now and can be made configurable later."
  }
];

export const homeCollectionHighlights: HomeCollectionHighlight[] = collections.map(
  (collection) => ({
    slug: collection.slug,
    name: collection.name,
    description: collection.description
  })
);

export const homeSupportTeasers: HomeSupportTeaser[] = [
  {
    slug: "shipping",
    title: "Shipping and pickup",
    description:
      "Set expectations around delivery timing, branch pickup, and where stock confirmation still depends on backend data.",
    href: "/support/shipping"
  },
  {
    slug: "faq",
    title: "FAQs and first-time guidance",
    description:
      "Answer common starter questions without forcing shoppers to leave the buying path.",
    href: "/support/faq"
  },
  {
    slug: "contact",
    title: "Talk to the shop",
    description:
      "Keep support access visible for pickup coordination, service concerns, and policy clarification.",
    href: "/support/contact"
  }
];
