import type { MetadataRoute } from "next"
import { siteConfig } from "@/config"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/api/og"],
        disallow: ["/api/"],
      },
    ],
    sitemap: `${siteConfig.baseUrl}/sitemap.xml`,
  }
}
