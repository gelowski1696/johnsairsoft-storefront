export type AssetCategory =
  | "logo"
  | "banner"
  | "product"
  | "store"
  | "icon"
  | "trust";

export type LocalAsset = {
  src: string;
  alt: string;
  category: AssetCategory;
  width?: number;
  height?: number;
  future3dPoster?: boolean;
};

type StoreAssetSet = {
  card: LocalAsset;
  gallery: [LocalAsset, ...LocalAsset[]];
  locationMarker: LocalAsset;
};

type ProductAssetSet = {
  card: LocalAsset;
  gallery: [LocalAsset, LocalAsset, LocalAsset];
  viewerPoster?: LocalAsset;
  futureModelKey?: string;
};

export const assetInventory = {
  logos: {
    primary: {
      src: "/assets/2021/05/vincents-hobby-shop-logo.png",
      alt: "Vincent's Hobby Shop logo",
      category: "logo",
      width: 300,
      height: 120
    }
  },
  banners: {
    flagshipStorefront: {
      src: "/assets/2024/01/vincent-airsoft-philippines.webp",
      alt: "John's Airsoft storefront banner",
      category: "banner"
    },
    arrivals: {
      src: "/assets/2026/03/arrivals.webp",
      alt: "New arrivals promotional banner",
      category: "banner"
    },
    upgraded: {
      src: "/assets/2024/05/upgraded.webp",
      alt: "Upgraded builds promotional banner",
      category: "banner"
    },
    starterPackage: {
      src: "/assets/2023/05/starter-package.jpg",
      alt: "Starter package banner",
      category: "banner"
    },
    newArrivalsEc: {
      src: "/assets/2022/06/new-arrivals-ec.jpg",
      alt: "New arrivals event banner",
      category: "banner"
    },
    lancerAnimated: {
      src: "/assets/2022/07/lancer-tactical-airsoft.gif",
      alt: "Lancer Tactical animated banner",
      category: "banner"
    },
    storesAnimated: {
      src: "/assets/2026/03/stores-ani.gif",
      alt: "Stores animated banner",
      category: "banner"
    }
  },
  trust: {
    shipping: {
      src: "/assets/2021/06/shipping.png",
      alt: "Shipping information icon",
      category: "trust"
    },
    payment: {
      src: "/assets/2021/10/payment-vincent.png",
      alt: "Payment methods graphic",
      category: "trust"
    },
    award: {
      src: "/assets/2021/09/vincent-award-300x196.jpg",
      alt: "Award and recognition image",
      category: "trust"
    },
    lifetimeService: {
      src: "/assets/2022/02/free-lifetime-service-warranty.jpg",
      alt: "Free lifetime service warranty banner",
      category: "trust"
    }
  },
  icons: {
    spinner: {
      src: "/assets/spinner.svg",
      alt: "Loading spinner",
      category: "icon"
    }
  },
  products: {
    nebulaReplica: {
      card: {
        src: "/assets/2026/01/lancer-archon-lt-36bv14-gen-4-nebula-ll-blk.webp",
        alt: "Lancer Archon Nebula airsoft replica",
        category: "product"
      },
      gallery: [
        {
          src: "/assets/2026/01/lancer-lt-36bv14-gen-4-nebula-2-etu-blk-1.webp",
          alt: "Nebula product hero angle",
          category: "product"
        },
        {
          src: "/assets/2026/01/lancer-lt-36bv14-gen-4-nebula-2-etu-blk-4.webp",
          alt: "Nebula product detail angle",
          category: "product"
        },
        {
          src: "/assets/2026/01/lancer-lt-36bv14-gen-4-nebula-2-etu-blk-7.webp",
          alt: "Nebula product side profile",
          category: "product"
        }
      ],
      viewerPoster: {
        src: "/assets/2026/01/lancer-lt-36bv14-gen-4-nebula-2-etu-blk-9.webp",
        alt: "Nebula product 3D poster",
        category: "product",
        future3dPoster: true
      },
      futureModelKey: "nebula-flagship"
    } satisfies ProductAssetSet,
    nebulaAltA: {
      card: {
        src: "/assets/2026/01/lancer-lt-36bv14-gen-4-nebula-2-etu-blk-3.webp",
        alt: "Nebula variant close-up",
        category: "product"
      },
      gallery: [
        {
          src: "/assets/2026/01/lancer-lt-36bv14-gen-4-nebula-2-etu-blk-3.webp",
          alt: "Nebula close-up view",
          category: "product"
        },
        {
          src: "/assets/2026/01/lancer-lt-36bv14-gen-4-nebula-2-etu-blk-5.webp",
          alt: "Nebula body detail",
          category: "product"
        },
        {
          src: "/assets/2026/01/lancer-lt-36bv14-gen-4-nebula-2-etu-blk-8.webp",
          alt: "Nebula full profile",
          category: "product"
        }
      ]
    } satisfies ProductAssetSet,
    nebulaAltB: {
      card: {
        src: "/assets/2026/01/lancer-lt-36bv14-gen-4-nebula-2-etu-blk-6.webp",
        alt: "Nebula handguard detail",
        category: "product"
      },
      gallery: [
        {
          src: "/assets/2026/01/lancer-lt-36bv14-gen-4-nebula-2-etu-blk-6.webp",
          alt: "Nebula front detail",
          category: "product"
        },
        {
          src: "/assets/2026/01/lancer-lt-36bv14-gen-4-nebula-2-etu-blk-8.webp",
          alt: "Nebula receiver detail",
          category: "product"
        },
        {
          src: "/assets/2026/01/lancer-lt-36bv14-gen-4-nebula-2-etu-blk-9.webp",
          alt: "Nebula stock detail",
          category: "product"
        }
      ]
    } satisfies ProductAssetSet
  },
  stores: {
    makati: {
      card: {
        src: "/assets/2021/04/makati-cinema-square.webp",
        alt: "Makati Cinema Square storefront",
        category: "store"
      },
      gallery: [
        {
          src: "/assets/2021/04/vincent-airsoft-makati-1.jpg",
          alt: "Makati showroom interior one",
          category: "store"
        },
        {
          src: "/assets/2021/04/vincent-airsoft-makati-2.jpg",
          alt: "Makati showroom interior two",
          category: "store"
        },
        {
          src: "/assets/2021/04/vincent-airsoft-makati-3.jpg",
          alt: "Makati showroom interior three",
          category: "store"
        }
      ],
      locationMarker: {
        src: "/assets/2021/04/makati-cinema-square.webp",
        alt: "Makati Cinema Square location marker",
        category: "store"
      }
    } satisfies StoreAssetSet,
    cubao: {
      card: {
        src: "/assets/2021/05/farmers-plaza-cubao.webp",
        alt: "Farmers Plaza Cubao storefront",
        category: "store"
      },
      gallery: [
        {
          src: "/assets/2021/05/farmers-plaza-cubao-airsoft-shop-1.jpg",
          alt: "Cubao showroom interior one",
          category: "store"
        },
        {
          src: "/assets/2021/05/farmers-plaza-cubao-airsoft-shop-2.jpg",
          alt: "Cubao showroom interior two",
          category: "store"
        },
        {
          src: "/assets/2021/05/farmers-plaza-cubao-airsoft-shop-3.jpg",
          alt: "Cubao showroom interior three",
          category: "store"
        }
      ],
      locationMarker: {
        src: "/assets/2021/05/farmers-plaza-cubao.webp",
        alt: "Farmers Plaza Cubao location marker",
        category: "store"
      }
    } satisfies StoreAssetSet,
    alabang: {
      card: {
        src: "/assets/2021/05/festival-mall-alabang.webp",
        alt: "Festival Mall Alabang storefront",
        category: "store"
      },
      gallery: [
        {
          src: "/assets/2021/05/alabang1.webp",
          alt: "Alabang store photo one",
          category: "store"
        },
        {
          src: "/assets/2021/05/alabang3.webp",
          alt: "Alabang store photo two",
          category: "store"
        },
        {
          src: "/assets/2021/05/alabang4.webp",
          alt: "Alabang store photo three",
          category: "store"
        }
      ],
      locationMarker: {
        src: "/assets/2021/05/festival-mall-alabang.webp",
        alt: "Festival Mall Alabang location marker",
        category: "store"
      }
    } satisfies StoreAssetSet,
    cartimar: {
      card: {
        src: "/assets/2021/05/cartimar-pasay.webp",
        alt: "Cartimar Pasay storefront",
        category: "store"
      },
      gallery: [
        {
          src: "/assets/2021/05/cartimar-shopping-center-airsoft-shop-1.jpg",
          alt: "Cartimar store photo one",
          category: "store"
        },
        {
          src: "/assets/2021/05/cartimar-shopping-center-airsoft-shop-2.jpg",
          alt: "Cartimar store photo two",
          category: "store"
        },
        {
          src: "/assets/2021/05/cartimar-shopping-center-airsoft-shop-3.jpg",
          alt: "Cartimar store photo three",
          category: "store"
        }
      ],
      locationMarker: {
        src: "/assets/2021/05/cartimar-pasay.webp",
        alt: "Cartimar Pasay location marker",
        category: "store"
      }
    } satisfies StoreAssetSet
  }
} as const;

export const siteAssets = {
  branding: {
    primaryLogo: assetInventory.logos.primary
  },
  hero: {
    primaryBanner: assetInventory.banners.flagshipStorefront,
    secondaryBanners: [
      assetInventory.banners.arrivals,
      assetInventory.banners.upgraded,
      assetInventory.banners.starterPackage
    ]
  },
  catalog: {
    featureBanners: [
      assetInventory.banners.arrivals,
      assetInventory.banners.upgraded,
      assetInventory.banners.newArrivalsEc
    ],
    productCardRotation: [
      assetInventory.products.nebulaReplica.card,
      assetInventory.products.nebulaAltA.card,
      assetInventory.products.nebulaAltB.card,
      assetInventory.banners.arrivals,
      assetInventory.banners.upgraded,
      assetInventory.banners.starterPackage
    ]
  },
  products: {
    flagship: assetInventory.products.nebulaReplica,
    alternateA: assetInventory.products.nebulaAltA,
    alternateB: assetInventory.products.nebulaAltB
  },
  stores: {
    manilaFlagship: assetInventory.stores.makati,
    quezonCityBranch: assetInventory.stores.cubao,
    futureExpansion: [assetInventory.stores.alabang, assetInventory.stores.cartimar]
  },
  trust: assetInventory.trust,
  icons: assetInventory.icons
} as const;
