import type { Metadata } from "next"
import dynamic from "next/dynamic"
import { siteConfig } from "@/config"
import { getOgImageUrl } from "@/utils/og-image"

const LogoGenerator = dynamic(
  () =>
    import("@/components/shared/og-image-generator").then((mod) => ({
      default: mod.OgImageGenerator,
    })),
  { ssr: true }
)

const title = "Free Logo Generator - Create Custom Text Logos"
const description =
  "Create a custom logo with your text, colors, typography, and roundness. Export your logo as PNG and SVG."
const ogImage = getOgImageUrl(title, description)

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "logo generator",
    "free logo maker",
    "text logo generator",
    "custom logo",
    "logo creator",
    ...siteConfig.keywords,
  ],
  alternates: { canonical: `${siteConfig.baseUrl}/logo` },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteConfig.baseUrl}/logo`,
    title,
    description,
    siteName: siteConfig.name,
    images: [
      { url: ogImage, width: 1200, height: 630, alt: title, type: "image/png" },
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
  return <LogoGenerator mode="logo" />
}
