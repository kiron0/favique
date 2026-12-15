import { siteConfig } from "@/config"

import { OgPage } from "@/config/og"

export function getOgImageUrl(page: OgPage) {
  return `${siteConfig.baseUrl}/api/og/${page}`
}
