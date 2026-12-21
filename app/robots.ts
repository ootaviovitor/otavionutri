import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/start-2027", "/privacidade"],
      disallow: ["/api/", "/admin", "/descadastro", "/start-2027/obrigado"],
    },
    sitemap: `${siteConfig.brand.domain}/sitemap.xml`,
  };
}
