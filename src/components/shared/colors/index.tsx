"use client"

import { ShuffleIcon } from "lucide-react"
import * as React from "react"

import { Banner } from "@/components/banner"
import {
          getInputValue,
          hslToRgb,
          oklabToRgb,
          oklchToOklab,
          parseHexString,
          parseHslString,
          parseOklchString,
          parseRgbString,
          rgbToHex,
} from "@/components/color-picker/utils"
import { Button } from "@/components/ui/button"
import {
          Card,
          CardContent,
          CardDescription,
          CardHeader,
          CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
          Select,
          SelectContent,
          SelectItem,
          SelectTrigger,
          SelectValue,
} from "@/components/ui/select"

import { CopyableField } from "./copyable-field"

type Format = "hex" | "rgb" | "hsl" | "oklch"

export function Colors() {
  const [inputType, setInputType] = React.useState<Format>("hex")
  const [inputText, setInputText] = React.useState<string>("#ffffff")

  const handleRandom = () => {
    const rand = () => Math.floor(Math.random() * 256)
    const hex = `#${rand().toString(16).padStart(2, "0")}${rand()
      .toString(16)
      .padStart(2, "0")}${rand().toString(16).padStart(2, "0")}`.toUpperCase()

    const next = getInputValue(inputType, hex)
    setInputText(next)
  }

  const hex = React.useMemo(() => {
    const text = inputText.trim()
    if (inputType === "hex") return parseHexString(text) || undefined
    if (inputType === "rgb") {
      const rgb = parseRgbString(text)
      return rgb ? rgbToHex(rgb[0], rgb[1], rgb[2], rgb[3]) : undefined
    }
    if (inputType === "hsl") {
      const hsl = parseHslString(text)
      if (!hsl) return undefined
      const rgb = hslToRgb(hsl[0], hsl[1], hsl[2])
      return rgbToHex(rgb[0], rgb[1], rgb[2])
    }
    if (inputType === "oklch") {
      const o = parseOklchString(text)
      if (!o) return undefined
      const [L, C, H] = o
      const [L_ok, a, b] = oklchToOklab(L, C, H)
      const rgb = oklabToRgb(L_ok, a, b)
      return rgbToHex(rgb[0], rgb[1], rgb[2])
    }
    return undefined
  }, [inputText, inputType])

  const isValid = hex !== undefined
  const rgbStr = React.useMemo(
    () => (hex ? getInputValue("rgb", hex) : ""),
    [hex]
  )
  const hslStr = React.useMemo(
    () => (hex ? getInputValue("hsl", hex) : ""),
    [hex]
  )
  const oklchStr = React.useMemo(
    () => (hex ? getInputValue("oklch", hex) : ""),
    [hex]
  )

  const rgbDisplay = rgbStr ? `rgb(${rgbStr})` : ""
  const hslDisplay = hslStr ? `hsl(${hslStr})` : ""
  const oklchDisplay = oklchStr ? `oklch(${oklchStr})` : ""

  const placeholder =
    inputType === "hex"
      ? "#FFFFFF"
      : inputType === "rgb"
        ? "255 255 255"
        : inputType === "hsl"
          ? "0.0 0.0% 100.0%"
          : "1.0000 0.0000 0.00"

  return (
    <div className="space-y-4 pb-2 md:space-y-6 lg:space-y-8">
      <Banner
        title="Color Converter / Formats"
        description="Convert colors between HEX, RGB, HSL, and OKLCH formats."
      />
      <div className="mx-auto w-full max-w-7xl space-y-20">
        <div className="mx-3 xl:mx-0">
          <Card className="w-full border-none">
            <CardHeader>
              <CardTitle className="text-xl font-bold md:text-2xl">
                Color Converter
              </CardTitle>
              <CardDescription className="text-sm">
                Enter a color value in the input field to convert it to the
                selected format.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="input-format" className="text-sm font-medium">
                  Input Format
                </Label>
                <Select
                  value={inputType}
                  onValueChange={(v) => setInputType(v as Format)}
                >
                  <SelectTrigger id="input-format" className="w-full">
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hex">HEX</SelectItem>
                    <SelectItem value="rgb">RGB</SelectItem>
                    <SelectItem value="hsl">HSL</SelectItem>
                    <SelectItem value="oklch">OKLCH</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="color-input" className="text-sm font-medium">
                  Color Value
                </Label>
                <div className="relative">
                  <Input
                    id="color-input"
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="w-full pr-10 font-mono"
                    placeholder={placeholder}
                    spellCheck={false}
                    autoComplete="off"
                  />
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={handleRandom}
                    className="absolute top-1/2 right-1 -translate-y-1/2 opacity-50 hover:opacity-100"
                    aria-label="Random color"
                    title="Random color"
                  >
                    <ShuffleIcon className="size-4" />
                  </Button>
                </div>
              </div>
              {isValid && hex && (
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Preview</Label>
                  <div
                    className="border-input h-24 w-full rounded-lg border shadow-sm transition-colors"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                </div>
              )}
            </CardContent>
          </Card>

          {isValid && (
            <Card className="w-full border-none">
              <CardHeader>
                <CardTitle className="text-xl font-bold md:text-2xl">
                  Converted Colors
                </CardTitle>
                <CardDescription className="text-sm">
                  The converted colors are displayed in the selected format.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <CopyableField
                  id="hex"
                  label="HEX"
                  value={hex || ""}
                  copyMessage="HEX copied!"
                />
                <CopyableField
                  id="rgb"
                  label="RGB"
                  value={rgbDisplay}
                  copyMessage="RGB copied!"
                />
                <CopyableField
                  id="hsl"
                  label="HSL"
                  value={hslDisplay}
                  copyMessage="HSL copied!"
                />
                <CopyableField
                  id="oklch"
                  label="OKLCH"
                  value={oklchDisplay}
                  copyMessage="OKLCH copied!"
                />
              </CardContent>
            </Card>
          )}

          {!isValid && inputText.trim() && (
            <Card className="border-destructive/50 bg-destructive/5 w-full">
              <CardHeader>
                <CardTitle className="text-xl font-bold md:text-2xl">
                  Invalid color
                </CardTitle>
                <CardDescription className="text-destructive text-sm">
                  {`'${inputText}' is not a valid color for the selected format.`}
                </CardDescription>
              </CardHeader>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
