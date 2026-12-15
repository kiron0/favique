import { siteConfig } from "@/config"

import { serializeJsonLd } from "@/lib/json-ld"

export function StructuredData() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.baseUrl,
  }

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.baseUrl,
    logo: new URL(siteConfig.logo, siteConfig.baseUrl).toString(),
    sameAs: [siteConfig.links.twitter, siteConfig.links.portfolio],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      url: siteConfig.baseUrl,
    },
  }

  const softwareApplicationSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.baseUrl,
    applicationCategory: "WebApplication",
    operatingSystem: "Web Browser",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Generate favicon from text",
      "Convert image to favicon",
      "Create favicon from emoji",
      "Logo generator",
      "Color converter",
      "Free favicon pack download",
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(softwareApplicationSchema),
        }}
      />
    </>
  )
}
