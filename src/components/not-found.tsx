"use client"

import Link from "next/link"
import { ChevronLeftIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"

export function NotFound() {
  return (
    <div className="flex h-svh w-full flex-col items-center justify-center gap-8 text-center">
      <div className="space-y-3 text-center">
        <p className="text-muted-foreground font-mono text-sm tabular-nums">
          404
        </p>
        <h1 className="text-4xl">Page not found</h1>
        <p className="text-muted-foreground text-lg text-balance">
          This address does not lead to any Favique page.
        </p>
      </div>
      <Link href="/" className={buttonVariants()}>
        <ChevronLeftIcon className="h-4 w-4" />
        Back to home
      </Link>
    </div>
  )
}
