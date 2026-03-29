import Image from "next/image";

import { siteAssets } from "@/lib/assets/asset-map";

type SiteLogoProps = {
  className?: string;
  priority?: boolean;
};

export function SiteLogo({ className, priority = false }: SiteLogoProps) {
  const logo = siteAssets.branding.primaryLogo;

  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={logo.width ?? 300}
      height={logo.height ?? 120}
      priority={priority}
      className={className}
      sizes="180px"
    />
  );
}
