import type { Metadata } from "next"
import { siteConfig } from "@/config"
import { getOgImageUrl } from "@/utils/og-image"

import { TermsOfUse } from "@/components/shared/terms-of-use"

const title = "Terms of Use"
const description =
  "These Terms of Use govern your use of our website and services. By accessing or using our website, you agree to comply with these terms. If you do not agree with any part of these terms, you must not use our website."
const ogImage = getOgImageUrl(title, description)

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
