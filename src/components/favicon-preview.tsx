"use client"

import * as React from "react"
import { MoonIcon, SunIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CustomImage } from "@/components/custom-image"

const sampleSizes = [16, 32, 180, 512] as const

export function FaviconPreview({ src }: { src: string | null }) {
  const [darkTab, setDarkTab] = React.useState(false)

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex-row items-center justify-between gap-4">
        <CardTitle className="text-lg">Live preview</CardTitle>
        <Button
          type="button"
          size="icon"
          variant="outline"
          onClick={() => setDarkTab((value) => !value)}
          aria-label={`Use ${darkTab ? "light" : "dark"} browser tab background`}
          title={`Use ${darkTab ? "light" : "dark"} tab background`}
        >
          {darkTab ? (
            <SunIcon className="size-4" />
          ) : (
            <MoonIcon className="size-4" />
          )}
        </Button>
      </CardHeader>
      <CardContent className="space-y-5">
        <div
          className={cn(
            "flex items-center gap-3 rounded-t-xl border p-3 text-sm shadow-sm transition-colors",
            darkTab ? "bg-zinc-900 text-zinc-100" : "bg-zinc-100 text-zinc-900"
          )}
        >
          <PreviewImage src={src} size={16} />
          <span className="truncate">Your website</span>
          <span aria-hidden="true" className="ml-auto opacity-60">
            ×
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {sampleSizes.map((size) => (
            <div
              key={size}
              className="grid min-w-0 place-items-center gap-2 rounded-xl border p-3"
            >
              <div className="checkerboard grid size-20 place-items-center overflow-hidden rounded-lg">
                <PreviewImage src={src} size={Math.min(size, 64)} />
              </div>
              <span className="text-muted-foreground text-xs">
                {size} × {size} px
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function PreviewImage({ src, size }: { src: string | null; size: number }) {
  return src ? (
    <CustomImage
      src={src}
      width={512}
      height={512}
      alt=""
      style={{ width: size, height: size }}
      className="object-contain"
    />
  ) : (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className="bg-muted block rounded-sm border"
    />
  )
}
