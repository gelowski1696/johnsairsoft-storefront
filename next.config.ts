import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  images: {
    formats: ["image/avif", "image/webp"]
  },
  async redirects() {
    return [
      {
        source: "/shop",
        destination: "/collections/airsoft-replicas",
        permanent: true
      },
      {
        source: "/airsoft/shop-by-brand.html",
        destination: "/brands",
        permanent: true
      },
      {
        source: "/airsoft/shop-by-category.html",
        destination: "/collections",
        permanent: true
      },
      {
        source: "/category/airsoft",
        destination: "/collections/airsoft-replicas",
        permanent: true
      },
      {
        source: "/category/stores",
        destination: "/stores",
        permanent: true
      },
      {
        source: "/faq",
        destination: "/support/faq",
        permanent: true
      },
      {
        source: "/contact-us",
        destination: "/support/contact",
        permanent: true
      },
      {
        source: "/my-account",
        destination: "/account",
        permanent: true
      }
    ];
  }
};

export default nextConfig;
