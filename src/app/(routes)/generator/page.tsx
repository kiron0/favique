import type { Metadata } from "next"
import { siteConfig } from "@/config"

import { Generator } from "@/components/shared/generator"

const title = "Favicon Generator - Text to Favicon"
const description =
  "Quickly generate your favicon from text by selecting the text, fonts, and colors. Download your favicon in the most up-to-date formats."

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
    canonical: `${siteConfig.baseUrl}/generator`,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteConfig.baseUrl}/generator`,
    title,
    description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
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
    images: [siteConfig.ogImage],
    creator: siteConfig.links.twitter,
  },
}

export default function Page() {
  return <Generator />
}
