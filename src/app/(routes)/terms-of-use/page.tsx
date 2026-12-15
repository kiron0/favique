import type { Metadata } from "next"
import { siteConfig } from "@/config"
import { getOgImageUrl } from "@/utils/og-image"

import { ogPages } from "@/config/og"
import { TermsOfUse } from "@/components/shared/terms-of-use"

const { title, description } = ogPages["terms-of-use"]
const ogImage = getOgImageUrl("terms-of-use")

export const metadata: Metadata = {
  title,
  description,
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: `${siteConfig.baseUrl}/terms-of-use`,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteConfig.baseUrl}/terms-of-use`,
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
  return <TermsOfUse />
}
