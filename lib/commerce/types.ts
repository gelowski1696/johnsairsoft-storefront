export type Breadcrumb = {
  label: string;
  href: string;
};

export type ProductSummary = {
  id: string;
  slug: string;
  sku: string;
  name: string;
  brand: string;
  category: string;
  subcategory: string;
  price: number;
  badge?: string;
  image: string;
  stockLabel: string;
  availability: string;
  shortDescription: string;
  searchTerms: string[];
  collectionSlugs: string[];
  sortRank: number;
  supports3d?: boolean;
};

export type ProductMediaImage = {
  id: string;
  kind: "image";
  label: string;
  src: string;
  alt: string;
};

export type ProductMediaViewer = {
  id: string;
  kind: "viewer3d";
  label: string;
  poster: string;
  posterAlt: string;
  modelUrl?: string;
};

export type ProductMediaItem = ProductMediaImage | ProductMediaViewer;

export type ProductTrustItem = {
  title: string;
  description: string;
};

export type ProductPurchaseNote = {
  label: string;
  value: string;
};

export type ProductDetail = ProductSummary & {
  description: string;
  specs: Array<{ label: string; value: string }>;
  compatibility: string[];
  supports3d: boolean;
  modelPoster?: string;
  mediaGallery: ProductMediaItem[];
  trustItems: ProductTrustItem[];
  purchaseNotes: ProductPurchaseNote[];
  pickupMessage: string;
  shippingMessage: string;
  supportMessage: string;
  breadcrumbCollectionSlug: string;
};

export type Collection = {
  slug: string;
  name: string;
  description: string;
  intro: string;
  breadcrumbs: Breadcrumb[];
  filterDefinitions: CatalogFilterDefinition[];
  defaultSort?: CatalogSort;
};

export type CatalogSort =
  | "featured"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "name-asc";

export type CatalogSortOption = {
  value: CatalogSort;
  label: string;
};

export type CatalogAppliedFilters = Record<string, string[]>;

export type CatalogFilterOption = {
  value: string;
  label: string;
  count: number;
};

export type CatalogFilterDefinition = {
  id: string;
  label: string;
};

export type CatalogFilterGroup = CatalogFilterDefinition & {
  options: CatalogFilterOption[];
};

export type CatalogListing = {
  products: ProductSummary[];
  totalItems: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  pageStart: number;
  pageEnd: number;
  sort: CatalogSort;
  sortOptions: CatalogSortOption[];
  filterGroups: CatalogFilterGroup[];
  appliedFilters: CatalogAppliedFilters;
};

export type CollectionPageData = {
  collection: Collection;
  listing: CatalogListing;
};

export type SearchPageData = {
  query: string;
  listing: CatalogListing;
  suggestions: string[];
};

export type ProductPageData = {
  product: ProductDetail;
  relatedProducts: ProductSummary[];
};

export type Brand = {
  slug: string;
  name: string;
  description: string;
  heroCopy: string;
};

export type CartLine = {
  id: string;
  product: ProductSummary;
  quantity: number;
};

export type Cart = {
  lines: CartLine[];
  subtotal: number;
  totalQuantity: number;
  shippingLabel: string;
  pickupLabel: string;
  estimatedTotalLabel: string;
};

export type CommerceSupportItem = {
  title: string;
  description: string;
  href: string;
  hrefLabel: string;
};

export type CheckoutSummary = {
  lineItems: CartLine[];
  subtotal: number;
  shippingEstimate: string;
  paymentOptions: string[];
  addressFields: string[];
  shippingOptions: string[];
  pickupOptions: string[];
  estimatedTotalLabel: string;
};

export type CartPageData = {
  cart: Cart;
  supportItems: CommerceSupportItem[];
};

export type CheckoutPageData = {
  summary: CheckoutSummary;
  supportItems: CommerceSupportItem[];
};

export type AccountShortcut = {
  title: string;
  description: string;
  href: string;
};

export type StoreImage = {
  src: string;
  alt: string;
};

export type AccountLandingData = {
  welcomeTitle: string;
  welcomeDescription: string;
  shortcuts: AccountShortcut[];
  supportItems: CommerceSupportItem[];
};

export type StoreLocation = {
  slug: string;
  name: string;
  address: string;
  hours: string[];
  phone: string;
  services: string[];
  landmark: string;
  mapUrl: string;
  heroImage: StoreImage;
  gallery: StoreImage[];
};

export type HomeHeroAction = {
  href: string;
  label: string;
};

export type HomeHeroStat = {
  value: string;
  label: string;
};

export type HomeHeroMedia = {
  posterImage: string;
  posterAlt: string;
  eyebrow: string;
  kicker: string;
  availabilityNote: string;
  supports3d: boolean;
  enhancementLabel: string;
  enhancementDescription: string;
};

export type HomeHero = {
  eyebrow: string;
  title: string;
  description: string;
  primaryAction: HomeHeroAction;
  secondaryAction: HomeHeroAction;
  stats: HomeHeroStat[];
  media: HomeHeroMedia;
};

export type HomeQuickEntry = {
  href: string;
  label: string;
  eyebrow: string;
  description: string;
};

export type HomeTrustItem = {
  label: string;
  value: string;
  detail: string;
};

export type HomeSupportTeaser = {
  slug: string;
  title: string;
  description: string;
  href: string;
};

export type HomeCollectionHighlight = {
  slug: string;
  name: string;
  description: string;
};

export type HomePageData = {
  hero: HomeHero;
  quickEntries: HomeQuickEntry[];
  featuredProducts: ProductSummary[];
  trustItems: HomeTrustItem[];
  collectionHighlights: HomeCollectionHighlight[];
  stores: StoreLocation[];
  supportTeasers: HomeSupportTeaser[];
};
