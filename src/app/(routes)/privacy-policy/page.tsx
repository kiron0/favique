import type { Metadata } from "next"
import { siteConfig } from "@/config"

import { PrivacyPolicy } from "@/components/shared/privacy-policy"

const title = "Privacy Policy"
const description =
  "This Privacy Policy explains how we collect, use, and protect your information when you use our website. We are committed to safeguarding your privacy and ensuring that your personal information is handled responsibly."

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
  },
}

export default function Page() {
  return <PrivacyPolicy />
}
