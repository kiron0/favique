import type { Metadata, Viewport } from "next"
import { Concert_One, Figtree } from "next/font/google"
import Script from "next/script"
import { siteConfig } from "@/config"
import { Providers } from "@/providers"

import { cn } from "@/lib/utils"

import "@/styles/globals.css"

const concertOne = Concert_One({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-concert-one",
})

const figtree = Figtree({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-figtree",
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
}

export function generateMetadata(): Metadata {
  return {
    title: {
      default: `${siteConfig.slogan} - ${siteConfig.name}`,
      template: `%s - ${siteConfig.name}`,
    },
    metadataBase: new URL(siteConfig.baseUrl),
    description: siteConfig.description,
    keywords: siteConfig.keywords,
    authors: [
      {
        name: siteConfig.author.name,
        url: siteConfig.links.portfolio,
      },
    ],
    creator: siteConfig.author.name,
    publisher: siteConfig.author.name,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: siteConfig.baseUrl,
      title: siteConfig.name,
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
      title: siteConfig.name,
      description: siteConfig.description,
      images: [siteConfig.ogImage],
      creator: siteConfig.links.twitter,
      site: siteConfig.links.twitter,
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      ],
      apple: "/apple-touch-icon.png",
    },
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <link
          rel="preconnect"
          href="https://pagead2.googlesyndication.com"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={cn("antialiased", concertOne.variable, figtree.variable)}
      >
        <a
          href="#main-content"
          className="focus:bg-background focus:text-foreground fixed top-2 left-2 z-100 -translate-y-20 rounded-md border px-4 py-3 font-medium shadow-lg transition-transform focus:translate-y-0"
        >
          Skip to main content
        </a>
        <Script
          id="google-ads"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7767850897360933"
          strategy="lazyOnload"
          crossOrigin="anonymous"
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
