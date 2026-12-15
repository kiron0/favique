export const ogPages = {
  text: {
    title: "Favicon Generator - Text to Favicon",
    description:
      "Quickly generate your favicon from text by selecting the text, fonts, and colors. Download your favicon in the most up-to-date formats.",
  },
  image: {
    title: "Favicon Generator - Image to Favicon",
    description:
      "Convert PNG, JPG, WebP, or SVG images into a complete PNG and ICO favicon pack.",
  },
  emoji: {
    title: "Favicon Generator - Emoji to Favicon",
    description:
      "Want to use an emoji for your favicon? Choose from a list of hundreds of emojis to generate a favicon for your website.",
  },
  og: {
    title: "Open Graph Image Generator - Create Social Preview Images",
    description:
      "Create a branded Open Graph image with custom text, colors, typography, and roundness. Export it as PNG and SVG.",
  },
  colors: {
    title: "Color Converter - HEX, RGB, HSL, OKLCH",
    description:
      "Convert colors between HEX, RGB, HSL, and OKLCH formats quickly and easily. Free online color converter tool.",
  },
  tutorials: {
    title: "Favicon Tutorials - How to Add Favicon to Website",
    description:
      "Want to learn how to install a favicon on your website? Interested in how the .ico format works? We've created easy, but comprehensive tutorials!",
  },
  "what-is-a-favicon": {
    title: "What is a Favicon? - Complete Guide",
    description:
      "Learn what a favicon is, why it's important, and how to create one for your website. Complete guide to favicons for web developers.",
  },
  "favicon-ico-format": {
    title:
      "How to Add a Favicon to a Website (ICO Format) - Step by Step Guide",
    description:
      "Learn how to add a favicon to your website in ICO format. This tutorial will guide you through the process step by step with examples.",
  },
  "favicon-png-format": {
    title:
      "How to Add a Favicon to a Website (PNG Format) - Step by Step Guide",
    description:
      "Learn how to add a favicon to your website in PNG format. This tutorial will guide you through the process step by step with examples.",
  },
  "squarespace-favicon": {
    title: "How to Add a Favicon to SquareSpace - Complete Guide",
    description:
      "Learn how to add a favicon to your SquareSpace website. This tutorial will guide you through the process step by step with screenshots.",
  },
  "privacy-policy": {
    title: "Privacy Policy",
    description:
      "This Privacy Policy explains how we collect, use, and protect your information when you use our website. We are committed to safeguarding your privacy and ensuring that your personal information is handled responsibly.",
  },
  "terms-of-use": {
    title: "Terms of Use",
    description:
      "These Terms of Use govern your use of our website and services. By accessing or using our website, you agree to comply with these terms. If you do not agree with any part of these terms, you must not use our website.",
  },
} as const satisfies Record<string, { title: string; description: string }>

export type OgPage = keyof typeof ogPages

export function isOgPage(value: string): value is OgPage {
  return Object.hasOwn(ogPages, value)
}
