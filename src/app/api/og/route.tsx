import { siteConfig } from "@/config"

import { renderOgCard } from "@/lib/og-card"

export const dynamic = "force-static"

export function GET() {
  return renderOgCard({
    title: siteConfig.slogan,
    description: "Create polished favicon assets.",
  })
}
