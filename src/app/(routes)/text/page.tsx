import type { Metadata } from "next"
import dynamic from "next/dynamic"
import { siteConfig } from "@/config"
import { getOgImageUrl } from "@/utils/og-image"

import { ogPages } from "@/config/og"

const Generator = dynamic(
  () =>
    import("@/components/shared/generator").then((mod) => ({
      default: mod.Generator,
    })),
  {
    ssr: true,
  }
)

const { title, description } = ogPages["text"]
const ogImage = getOgImageUrl("text")

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "text to favicon",
    "favicon generator",
    "favicon from text",
    "create favicon from text",
    "custom favicon generator",
    "favicon maker",
    ...siteConfig.keywords,
  ],
  alternates: {
    canonical: `${siteConfig.baseUrl}/text`,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteConfig.baseUrl}/text`,
    title,
    description,
    siteName: siteConfig.name,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: title,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
    creator: siteConfig.links.twitter,
  },
}

export default function Page() {
  return <Generator />
}
