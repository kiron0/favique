import type { Metadata } from "next"
import { siteConfig } from "@/config"
import { getOgImageUrl } from "@/utils/og-image"

import { Tutorials } from "@/components/shared/tutorials"

const title = "Favicon Tutorials - How to Add Favicon to Website"
const description =
  "Want to learn how to install a favicon on your website? Interested in how the .ico format works? We've created easy, but comprehensive tutorials!"
const ogImage = getOgImageUrl(title, description)

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "favicon tutorial",
    "how to add favicon",
    "favicon installation",
    "favicon guide",
    "favicon.ico tutorial",
    "website favicon tutorial",
    ...siteConfig.keywords,
  ],
  alternates: {
    canonical: `${siteConfig.baseUrl}/tutorials`,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteConfig.baseUrl}/tutorials`,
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
  return <Tutorials />
}
