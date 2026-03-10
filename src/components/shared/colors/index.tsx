"use client"

import * as React from "react"
import { ShuffleIcon } from "lucide-react"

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
import { Banner } from "@/components/banner"
import { ColorPicker } from "@/components/color-picker"
import {
  getInputValue,
  hexToRgb,
  hslToRgb,
  oklabToRgb,
  oklchToOklab,
  parseHexString,
  parseHslString,
  parseOklchString,
  parseRgbString,
  rgbToHex,
} from "@/components/color-picker/utils"
import { notifyError, notifySuccess } from "@/components/toast"

import { CopyableField } from "./copyable-field"

type Format = "hex" | "rgb" | "hsl" | "oklch"

const DEFAULT_HEX = "#FFFFFF"

const FORMAT_DETAILS: Record<
  Format,
  {
    label: string
    placeholder: string
    example: string
    syntax: string
  }
> = {
  hex: {
    label: "HEX",
    placeholder: "#FFFFFF",
    example: "#0F172A",
    syntax: "a hex color like #FFFFFF or #FFF",
  },
  rgb: {
    label: "RGB",
    placeholder: "255 255 255",
    example: "15 23 42",
    syntax: "three RGB values like 255 255 255 or rgb(255 255 255)",
  },
  hsl: {
    label: "HSL",
    placeholder: "0.0 0.0% 100.0%",
    example: "222 47.4% 11.2%",
    syntax: "hue, saturation, and lightness like 222 47.4% 11.2%",
  },
  oklch: {
    label: "OKLCH",
    placeholder: "1.0000 0.0000 0.00",
    example: "0.257 0.046 262.3",
    syntax: "lightness, chroma, and hue like 0.257 0.046 262.3",
  },
}

const QUICK_COLORS = [
  { label: "White", hex: "#FFFFFF" },
  { label: "Slate", hex: "#0F172A" },
  { label: "Ocean", hex: "#0EA5E9" },
  { label: "Mint", hex: "#10B981" },
  { label: "Sunset", hex: "#F97316" },
  { label: "Rose", hex: "#E11D48" },
] as const

const steps = [
  "Enter a color in any supported format",
  "Switch between HEX, RGB, HSL, and OKLCH",
  "Copy the output you need for your project",
] as const

function parseInputToHex(text: string, inputType: Format): string | undefined {
  const trimmed = text.trim()
  if (!trimmed) return undefined

  if (inputType === "hex") return parseHexString(trimmed) || undefined
  if (inputType === "rgb") {
    const rgb = parseRgbString(trimmed)
    return rgb ? rgbToHex(rgb[0], rgb[1], rgb[2], rgb[3]) : undefined
  }
  if (inputType === "hsl") {
    const hsl = parseHslString(trimmed)
    if (!hsl) return undefined
    const rgb = hslToRgb(hsl[0], hsl[1], hsl[2])
    return rgbToHex(rgb[0], rgb[1], rgb[2])
  }

  const oklch = parseOklchString(trimmed)
  if (!oklch) return undefined
  const [L, C, H] = oklch
  const [L_ok, a, b] = oklchToOklab(L, C, H)
  const rgb = oklabToRgb(L_ok, a, b)
  return rgbToHex(rgb[0], rgb[1], rgb[2])
}

function parseColorFromAnyFormat(text: string): string | undefined {
  return (
    parseHexString(text) ||
    (() => {
      const rgb = parseRgbString(text)
      return rgb ? rgbToHex(rgb[0], rgb[1], rgb[2], rgb[3]) : undefined
    })() ||
    (() => {
      const hsl = parseHslString(text)
      if (!hsl) return undefined
      const rgb = hslToRgb(hsl[0], hsl[1], hsl[2])
      return rgbToHex(rgb[0], rgb[1], rgb[2])
    })() ||
    (() => {
      const oklch = parseOklchString(text)
      if (!oklch) return undefined
      const [L, C, H] = oklch
      const [L_ok, a, b] = oklchToOklab(L, C, H)
      const rgb = oklabToRgb(L_ok, a, b)
      return rgbToHex(rgb[0], rgb[1], rgb[2])
    })()
  )
}

function getReadableTextColor(hex: string): string {
  const rgb = hexToRgb(hex)
  if (!rgb) return "#111827"

  const [r, g, b] = rgb
  const [red, green, blue] = [r, g, b].map((value) => {
    const channel = value / 255
    return channel <= 0.03928
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4
  })

  const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue
  return luminance > 0.45 ? "#111827" : "#FFFFFF"
}

export function Colors() {
  const [inputType, setInputType] = React.useState<Format>("hex")
  const [inputText, setInputText] = React.useState<string>(DEFAULT_HEX)

  const hex = React.useMemo(
    () => parseInputToHex(inputText, inputType),
    [inputText, inputType]
  )
  const isValid = hex !== undefined
  const formatDetails = FORMAT_DETAILS[inputType]

  const applyHexToCurrentFormat = React.useCallback(
    (nextHex: string) => {
      setInputText(getInputValue(inputType, nextHex))
    },
    [inputType]
  )

  const handleRandom = React.useCallback(() => {
    const rand = () => Math.floor(Math.random() * 256)
    const hex = `#${rand().toString(16).padStart(2, "0")}${rand()
      .toString(16)
      .padStart(2, "0")}${rand().toString(16).padStart(2, "0")}`.toUpperCase()

    applyHexToCurrentFormat(hex)
  }, [applyHexToCurrentFormat])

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

  const previewTextColor = React.useMemo(
    () => (hex ? getReadableTextColor(hex) : "#111827"),
    [hex]
  )
  const helperText = !inputText.trim()
    ? `Enter ${formatDetails.label} input. Example: ${formatDetails.example}.`
    : isValid
      ? `Valid ${formatDetails.label} color. Switch formats, paste a new value, or fine-tune it with the picker.`
      : `Expected ${formatDetails.syntax}. Example: ${formatDetails.example}.`

  const handleFormatChange = (nextType: string) => {
    const format = nextType as Format
    setInputType(format)
    if (hex) {
      setInputText(getInputValue(format, hex))
    }
  }

  const handleNormalize = React.useCallback(() => {
    if (!inputText.trim()) {
      setInputText("")
      return
    }

    if (!hex) {
      notifyError({
        title: "Invalid color",
        description: `Please enter ${formatDetails.syntax}.`,
      })
      return
    }

    setInputText(getInputValue(inputType, hex))
    notifySuccess({
      title: "Formatted",
      description: `${formatDetails.label} value normalized.`,
    })
  }, [formatDetails.label, formatDetails.syntax, hex, inputText, inputType])

  const handleReset = React.useCallback(() => {
    setInputType("hex")
    setInputText(DEFAULT_HEX)
  }, [])

  const handlePaste = React.useCallback(async () => {
    if (!navigator.clipboard?.readText) {
      notifyError({
        title: "Clipboard unavailable",
        description: "Your browser does not allow clipboard reading here.",
      })
      return
    }

    try {
      const rawText = (await navigator.clipboard.readText()).trim()
      if (!rawText) {
        notifyError({
          title: "Clipboard is empty",
          description: "Copy a color value first, then try again.",
        })
        return
      }

      const nextHex = parseColorFromAnyFormat(rawText)
      if (!nextHex) {
        setInputText(rawText)
        notifyError({
          title: "Unsupported color",
          description:
            "Clipboard text was pasted, but it could not be parsed as HEX, RGB, HSL, or OKLCH.",
        })
        return
      }

      setInputText(getInputValue(inputType, nextHex))
      notifySuccess({
        title: "Pasted",
        description: `Color pasted as ${formatDetails.label}.`,
      })
    } catch {
      notifyError({
        title: "Paste failed",
        description: "Clipboard access was blocked. Paste manually if needed.",
      })
    }
  }, [formatDetails.label, inputType])

  const handleInputBlur = React.useCallback(() => {
    if (hex) {
      setInputText(getInputValue(inputType, hex))
    }
  }, [hex, inputType])

  return (
    <div className="space-y-4 pb-2 md:space-y-6 lg:space-y-8">
      <Banner
        label="Color Converter"
        title="Convert colors between common formats."
        description="Work with HEX, RGB, HSL, and OKLCH values in one place, with live preview and copyable output."
        steps={[...steps]}
      />
      <div className="mx-auto w-full max-w-7xl space-y-20">
        <div className="mx-3 xl:mx-0">
          <Card className="w-full border-none">
            <CardHeader>
              <CardTitle className="text-xl font-bold md:text-2xl">
                Color Converter
              </CardTitle>
              <CardDescription className="text-sm">
                Enter a color value, adjust it with the picker, and copy the
                converted formats instantly.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_260px]">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label
                      htmlFor="input-format"
                      className="text-sm font-medium"
                    >
                      Input Format
                    </Label>
                    <Select
                      value={inputType}
                      onValueChange={handleFormatChange}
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
                    <p className="text-muted-foreground text-xs">
                      Switching formats keeps the same color and rewrites the
                      input for the selected format when possible.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="color-input"
                      className="text-sm font-medium"
                    >
                      Color Value
                    </Label>
                    <div className="relative">
                      <Input
                        id="color-input"
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onBlur={handleInputBlur}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault()
                            handleNormalize()
                          }
                        }}
                        className="w-full pr-10 font-mono"
                        placeholder={formatDetails.placeholder}
                        spellCheck={false}
                        autoComplete="off"
                        aria-invalid={
                          !isValid && inputText.trim() ? true : undefined
                        }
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
                    <p
                      className={
                        !inputText.trim()
                          ? "text-muted-foreground text-xs"
                          : isValid
                            ? "text-xs text-emerald-600 dark:text-emerald-400"
                            : "text-destructive text-xs"
                      }
                    >
                      {helperText}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handlePaste}
                    >
                      Paste
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleNormalize}
                    >
                      Format value
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleReset}
                    >
                      Reset
                    </Button>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <Label className="text-sm font-medium">
                        Quick Examples
                      </Label>
                      <span className="text-muted-foreground font-mono text-xs">
                        {formatDetails.example}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_COLORS.map((color) => (
                        <Button
                          key={color.hex}
                          type="button"
                          variant="outline"
                          className="gap-3 pr-3"
                          onClick={() => applyHexToCurrentFormat(color.hex)}
                        >
                          <span
                            className="h-4 w-4 rounded-full border"
                            style={{ backgroundColor: color.hex }}
                            aria-hidden="true"
                          />
                          {color.label}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-muted/30 space-y-4 rounded-xl border p-4">
                  <div className="space-y-2">
                    <Label
                      htmlFor="project-color-picker"
                      className="text-sm font-medium"
                    >
                      Quick Picker
                    </Label>
                    <div id="project-color-picker">
                      <ColorPicker
                        value={hex ?? DEFAULT_HEX}
                        onChange={applyHexToCurrentFormat}
                      />
                    </div>
                    <p className="text-muted-foreground text-xs">
                      Use the shared project picker for fast visual adjustments.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Preview</Label>
                    <div
                      className="border-input flex h-28 w-full items-center justify-center rounded-lg border shadow-sm transition-colors"
                      style={{
                        backgroundColor: hex ?? "#F8FAFC",
                        color: previewTextColor,
                      }}
                      title={hex ?? "No valid color yet"}
                    >
                      <span className="px-3 text-center font-semibold">
                        {hex ?? "Waiting for a valid color"}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-xs">
                      Suggested foreground:{" "}
                      <span className="font-mono">{previewTextColor}</span>
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {isValid && (
            <Card className="w-full border-none">
              <CardHeader>
                <CardTitle className="text-xl font-bold md:text-2xl">
                  Converted Colors
                </CardTitle>
                <CardDescription className="text-sm">
                  Copy the exact output you need for CSS, design tokens, or
                  documentation.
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
                  {`'${inputText}' does not match ${formatDetails.syntax}. Try ${formatDetails.example}.`}
                </CardDescription>
              </CardHeader>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
