import type { MetadataRoute } from "next"
import { siteConfig } from "@/config"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/text",
    "/image",
    "/emoji",
    "/og",
    "/logo",
    "/colors",
    "/tutorials",
    "/tutorials/what-is-a-favicon",
    "/tutorials/how-to-add-a-favicon-to-a-website-ico-format",
    "/tutorials/how-to-add-a-favicon-to-a-website-png-format",
    "/tutorials/square-space-favicon",
    "/privacy-policy",
    "/terms-of-use",
  ]

  return routes.map((route) => ({
    url: `${siteConfig.baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : route.startsWith("/tutorials") ? 0.8 : 0.7,
  }))
}
