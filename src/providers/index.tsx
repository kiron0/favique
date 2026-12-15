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
      <main
        id="main-content"
        tabIndex={-1}
        className="flex min-h-svh w-full flex-col overflow-auto outline-none"
      >
        {children}
      </main>
      <Analytics />
      <Footer />
      <Toaster />
      <NextTopLoader
        color="#209cee"
        height={2}
        shadow={false}
        showSpinner={false}
        showForHashAnchor={false}
      />
    </ThemeProvider>
  )
}
