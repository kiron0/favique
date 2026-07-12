import { siteConfig } from "@/config"

export function getOgImageUrl(title: string, description: string) {
  const params = new URLSearchParams({ title, description })

  return `${siteConfig.baseUrl}/api/og?${params.toString()}`
}
