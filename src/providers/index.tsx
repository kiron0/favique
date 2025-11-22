"use client"

import dynamic from "next/dynamic"

import { Toaster } from "@/components/ui/toaster"
import { Footer } from "@/components/shared/footer"
import { Navbar } from "@/components/shared/navbar"

import { ThemeProvider } from "./theme-provider"

const Analytics = dynamic(
  () =>
    import("@vercel/analytics/next").then((mod) => ({
      default: mod.Analytics,
    })),
  {
    ssr: false,
  }
)

const NextTopLoader = dynamic(() => import("nextjs-toploader"), {
  ssr: false,
})

export function Providers({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      disableTransitionOnChange
    >
      <Navbar />
      <main className="flex min-h-svh w-full flex-col overflow-auto">
        {children}
      </main>
      <Analytics />
      <Footer />
      <Toaster />
      <NextTopLoader showForHashAnchor={false} />
    </ThemeProvider>
  )
}
