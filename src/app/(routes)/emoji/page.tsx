import type { Metadata } from "next"
import dynamic from "next/dynamic"
import { siteConfig } from "@/config"
import { getOgImageUrl } from "@/utils/og-image"

const Emoji = dynamic(
  () =>
    import("@/components/shared/emoji").then((mod) => ({ default: mod.Emoji })),
  {
    ssr: true,
  }
)

const title = "Favicon Generator - Emoji to Favicon"
const description =
  "Want to use an emoji for your favicon? Choose from a list of hundreds of emojis to generate a favicon for your website."
const ogImage = getOgImageUrl(title, description)

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "emoji favicon",
    "favicon from emoji",
    "emoji to favicon",
    "create emoji favicon",
    "custom emoji favicon",
    ...siteConfig.keywords,
  ],
  alternates: {
    canonical: `${siteConfig.baseUrl}/emoji`,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteConfig.baseUrl}/emoji`,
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
  return <Emoji />
}
