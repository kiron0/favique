"use client"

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
import { CopyButton } from "@/components/copy-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
          Select,
          SelectContent,
          SelectItem,
          SelectTrigger,
          SelectValue,
} from "@/components/ui/select"

export function Colors() {
  const [inputType, setInputType] = React.useState<
    "hex" | "rgb" | "hsl" | "oklch"
  >("hex")
  const [inputText, setInputText] = React.useState<string>("#ffffff")

  const hex = React.useMemo(() => {
    const text = inputText.trim()
    if (inputType === "hex") {
      return parseHexString(text) || undefined
    }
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
      const oklch = parseOklchString(text)
      if (!oklch) return undefined
      const [L, C, H] = oklch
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

  return (
    <div className="space-y-4 pb-2 md:space-y-6 lg:space-y-8">
      <Banner
        title="Color Converter / Formats"
        description="Convert colors between HEX, RGB, HSL, and OKLCH formats."
      />
      <div className="mx-auto w-full max-w-7xl space-y-20">
        <div className="mx-3 max-w-2xl flex-col space-y-8 xl:mx-0">
          <Card className="w-full border-none">
            <CardHeader>
              <CardTitle className="text-xl font-bold md:text-2xl">
                Input Color
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="input-format" className="text-sm font-medium">
                  Input Format
                </Label>
                <Select
                  value={inputType}
                  onValueChange={(v) =>
                    setInputType(v as "hex" | "rgb" | "hsl" | "oklch")
                  }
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
                <Input
                  id="color-input"
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="w-full font-mono"
                  placeholder={
                    inputType === "hex"
                      ? "#FFFFFF"
                      : inputType === "rgb"
                        ? "255 255 255"
                        : inputType === "hsl"
                          ? "0.0 0.0% 100.0%"
                          : "1.0000 0.0000 0.00"
                  }
                  spellCheck={false}
                  autoComplete="off"
                />
              </div>

              {isValid && hex && (
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Preview</Label>
                  <div
                    className="h-24 w-full rounded-lg border-2 shadow-sm transition-colors"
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
                  Converted Values
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="hex" className="text-sm font-medium">
                    HEX
                  </Label>
                  <div className="relative">
                    <Input
                      id="hex"
                      readOnly
                      value={hex || ""}
                      className="pr-10 font-mono"
                    />
                    {hex && (
                      <div className="absolute top-1/2 right-2 -translate-y-1/2">
                        <CopyButton content={hex} copyMessage="HEX copied!" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="rgb" className="text-sm font-medium">
                    RGB
                  </Label>
                  <div className="relative">
                    <Input
                      id="rgb"
                      readOnly
                      value={rgbStr}
                      className="pr-10 font-mono"
                    />
                    {rgbStr && (
                      <div className="absolute top-1/2 right-2 -translate-y-1/2">
                        <CopyButton content={rgbStr} copyMessage="RGB copied!" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hsl" className="text-sm font-medium">
                    HSL
                  </Label>
                  <div className="relative">
                    <Input
                      id="hsl"
                      readOnly
                      value={hslStr}
                      className="pr-10 font-mono"
                    />
                    {hslStr && (
                      <div className="absolute top-1/2 right-2 -translate-y-1/2">
                        <CopyButton content={hslStr} copyMessage="HSL copied!" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="oklch" className="text-sm font-medium">
                    OKLCH
                  </Label>
                  <div className="relative">
                    <Input
                      id="oklch"
                      readOnly
                      value={oklchStr}
                      className="pr-10 font-mono"
                    />
                    {oklchStr && (
                      <div className="absolute top-1/2 right-2 -translate-y-1/2">
                        <CopyButton
                          content={oklchStr}
                          copyMessage="OKLCH copied!"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {!isValid && inputText.trim() && (
            <Card className="border-destructive/50 w-full bg-destructive/5">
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
