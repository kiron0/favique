import type { Metadata } from "next"
import dynamic from "next/dynamic"
import { siteConfig } from "@/config"
import { getOgImageUrl } from "@/utils/og-image"

const OgImageGenerator = dynamic(
  () =>
    import("@/components/shared/og-image-generator").then((mod) => ({
      default: mod.OgImageGenerator,
    })),
  {
    ssr: true,
  }
)

const title = "Open Graph Image Generator - Create Social Preview Images"
const description =
  "Create a branded Open Graph image with custom text, colors, typography, and roundness. Export it as PNG and SVG."
const ogImage = getOgImageUrl(title, description)

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "open graph image generator",
    "og image generator",
    "social preview image",
    "social media image generator",
    "custom og image",
    ...siteConfig.keywords,
  ],
  alternates: {
    canonical: `${siteConfig.baseUrl}/og`,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteConfig.baseUrl}/og`,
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
  return <OgImageGenerator />
}
