import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      images: [`${SITE_URL}/og-image.png`],
    },
    { url: `${SITE_URL}/privacidad` },
    { url: `${SITE_URL}/terminos` },
    { url: `${SITE_URL}/changelog` },
  ];
}
