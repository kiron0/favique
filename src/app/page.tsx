import type { Metadata } from "next"
import { siteConfig } from "@/config"

import { Home } from "@/components/shared/home"
import { StructuredData } from "@/components/structured-data"

export const metadata: Metadata = {
  title: {
    default: siteConfig.slogan,
    absolute: siteConfig.slogan,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  alternates: {
    canonical: siteConfig.baseUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.baseUrl,
    title: siteConfig.slogan,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.slogan,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: siteConfig.links.twitter,
    site: siteConfig.links.twitter,
  },
}

export default function Page() {
  return (
    <>
      <StructuredData />
      <Home />
    </>
  )
}
