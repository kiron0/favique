import type { Metadata } from "next"
import dynamic from "next/dynamic"
import { siteConfig } from "@/config"

const Converter = dynamic(
  () =>
    import("@/components/shared/converter").then((mod) => ({
      default: mod.Converter,
    })),
  {
    ssr: true,
  }
)

const title = "Favicon Generator - Image to Favicon"
const description =
  "Quickly generate your favicon from an image by uploading your image below. Download your favicon in the most up to date formats."

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "image to favicon",
    "favicon converter",
    "convert image to favicon",
    "favicon from image",
    "png to favicon",
    "jpg to favicon",
    "svg to favicon",
    ...siteConfig.keywords,
  ],
  alternates: {
    canonical: `${siteConfig.baseUrl}/converter`,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteConfig.baseUrl}/converter`,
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
  return <Converter />
}
