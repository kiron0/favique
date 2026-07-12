"use client"

import { Route } from "next"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Banner } from "@/components/banner"
import { CustomImage } from "@/components/custom-image"
import { Resources } from "@/components/shared/resources"

interface Tool {
  name: string
  path: string
  img: string
  description: string
  badge: string
  cta: string
}

const creationTools: Tool[] = [
  {
    name: "Image",
    path: "/image",
    img: "/assets/covers/image.svg",
    description:
      "Convert an existing logo or image into a favicon pack for modern browsers.",
    badge: "Most direct",
    cta: "Convert image",
  },
  {
    name: "Text",
    path: "/text",
    img: "/assets/covers/text.svg",
    description:
      "Generate a favicon from text when you need a simple identity quickly.",
    badge: "From scratch",
    cta: "Generate from text",
  },
  {
    name: "Emoji",
    path: "/emoji",
    img: "/assets/covers/emoji.svg",
    description:
      "Create a favicon from an emoji for a lightweight and fast starting point.",
    badge: "Quick start",
    cta: "Pick emoji",
  },
  {
    name: "Open Graph",
    path: "/og",
    img: "/assets/covers/og.svg",
    description:
      "Create a branded social preview with custom text, colors, typography, and roundness, then export PNG and SVG assets.",
    badge: "Social preview",
    cta: "Create OG image",
  },
  {
    name: "Logo",
    path: "/logo",
    img: "/assets/covers/logo.svg",
    description:
      "Create a custom text logo with your colors, typography, and roundness, then export PNG and SVG assets.",
    badge: "Brand asset",
    cta: "Create logo",
  },
]

const utilityTools: Tool[] = [
  {
    name: "Colors",
    path: "/colors",
    img: "/assets/covers/colors.svg",
    description:
      "Convert and inspect brand colors across HEX, RGB, HSL, and OKLCH.",
    badge: "Design support",
    cta: "Explore colors",
  },
  {
    name: "Tutorials",
    path: "/tutorials",
    img: "/assets/covers/tutorials.svg",
    description:
      "Follow installation guides and format-specific tutorials once your files are ready.",
    badge: "Guides",
    cta: "Read tutorials",
  },
]

const steps = [
  "Choose image, text, emoji, or logo",
  "Edit with a live favicon preview",
  "Download the pack and install it",
] as const

export function Home() {
  return (
    <div className="space-y-4 pb-2 md:space-y-6 lg:space-y-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 p-4 xl:p-0">
        <Banner
          label="Favicon Generator"
          title="Create a complete favicon pack in seconds."
          description="Start with an image, text, emoji, or logo. Preview every size, download one ready-to-use pack, then follow the installation guide."
          steps={[...steps]}
        />

        <section className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/image">
              Upload an image
              <ArrowRightIcon className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/text">Use text</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/emoji">Use emoji</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/og">Create OG image</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/logo">Create logo</Link>
          </Button>
        </section>

        <ul
          aria-label="Product benefits"
          className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4"
        >
          {[
            "Free to use",
            "No signup",
            "Image processing stays in your browser",
            "ICO, PNG, manifest + HTML",
          ].map((item) => (
            <li
              key={item}
              className="bg-muted/30 rounded-xl border p-4 font-medium"
            >
              ✓ {item}
            </li>
          ))}
        </ul>

        <section className="w-full space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold md:text-3xl">
              Choose your starting point
            </h2>
            <p className="text-muted-foreground max-w-2xl text-sm md:text-base">
              Choose the workflow that matches what you have.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {creationTools.map((item) => (
              <Link
                key={item.name}
                href={item.path as Route}
                className="group bg-background hover:bg-muted/20 flex h-full flex-col overflow-hidden rounded-xl border shadow-sm transition-colors"
              >
                <CustomImage
                  src={item.img}
                  className="h-44 w-full object-cover"
                  width={1200}
                  height={720}
                  alt={`${item.name} tool preview`}
                />
                <div className="flex flex-1 flex-col justify-between gap-5 p-5">
                  <div className="space-y-3">
                    <span className="text-muted-foreground inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase">
                      {item.badge}
                    </span>
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold">{item.name}</h3>
                      <p className="text-muted-foreground text-sm leading-6">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t pt-4">
                    <span className="text-sm font-medium">{item.cta}</span>
                    <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold md:text-3xl">What you get</h2>
            <p className="text-muted-foreground">
              One ZIP with assets and instructions for modern browsers and
              devices.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "favicon.ico",
              "16–512 px PNG files",
              "Apple touch icon",
              "Web manifest + HTML snippet",
            ].map((file) => (
              <div
                key={file}
                className="rounded-xl border p-4 font-mono text-sm"
              >
                {file}
              </div>
            ))}
          </div>
        </section>

        <section className="w-full space-y-6">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">
              Utilities and guides
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {utilityTools.map((item) => (
              <Link
                key={item.name}
                href={item.path as Route}
                className="hover:bg-muted/20 flex items-center gap-5 rounded-xl border p-5"
              >
                <CustomImage
                  src={item.img}
                  width={120}
                  height={80}
                  alt=""
                  className="h-20 w-28 rounded-lg object-cover"
                />
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-muted-foreground mt-1 text-sm">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <Resources />
      </div>
    </div>
  )
}
