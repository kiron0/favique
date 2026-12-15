import type { Metadata } from "next"
import { siteConfig } from "@/config"
import { getOgImageUrl } from "@/utils/og-image"

import { ogPages } from "@/config/og"
import { PrivacyPolicy } from "@/components/shared/privacy-policy"

const { title, description } = ogPages["privacy-policy"]
const ogImage = getOgImageUrl("privacy-policy")

export const metadata: Metadata = {
  title,
  description,
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: `${siteConfig.baseUrl}/privacy-policy`,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteConfig.baseUrl}/privacy-policy`,
    title,
    description,
    siteName: siteConfig.name,
    images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
}

export default function Page() {
  return <PrivacyPolicy />
}
