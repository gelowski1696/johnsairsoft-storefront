import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import type { CSSProperties, ReactNode } from "react";

import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/metadata";
import { buildOrganizationSchema, siteName } from "@/lib/metadata";

import "./globals.css";

const bodyFont = Inter({
  subsets: ["latin"],
  display: "swap"
});

const headingFont = Space_Grotesk({
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = buildMetadata({
  title: siteName,
  description:
    "Premium tactical retail storefront scaffold for John's Airsoft and Vincent's Hobby Shop."
});

metadata.icons = {
  icon: "/favicon.svg",
  shortcut: "/favicon.svg",
  apple: "/apple-touch-icon.svg"
};

const themeInitScript = `
(() => {
  const storageKey = "theme-preference";
  const storedTheme = localStorage.getItem(storageKey);
  const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const theme = storedTheme === "light" || storedTheme === "dark" ? storedTheme : preferredTheme;
  document.documentElement.dataset.theme = theme;
})();
`;

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      style={
        {
          "--font-body": bodyFont.style.fontFamily,
          "--font-heading": headingFont.style.fontFamily
        } as CSSProperties
      }
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <JsonLd data={buildOrganizationSchema()} />
        {children}
      </body>
    </html>
  );
}
