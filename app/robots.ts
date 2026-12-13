import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/privacidade"],
      disallow: ["/api/", "/descadastro"],
    },
    sitemap: `${siteConfig.brand.domain}/sitemap.xml`,
  };
}
