"use client"

import * as React from "react"
import { AlertCircle, CheckCircle2, ShuffleIcon } from "lucide-react"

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
import { Banner } from "@/components/banner"
import { ColorPicker } from "@/components/color-picker"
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
import { notifyError, notifySuccess } from "@/components/toast"
import { cn } from "@/lib/utils"

import { CopyableField } from "./copyable-field"

type Format = "hex" | "rgb" | "hsl" | "oklch"
type ValidationState = "empty" | "valid" | "invalid"

const DEFAULT_HEX = "#FFFFFF"

const FORMAT_DETAILS: Record<
  Format,
  {
    label: string
    description: string
    placeholder: string
    example: string
    syntax: string
    tokens: readonly string[]
  }
> = {
  hex: {
    label: "HEX",
    description: "Best for design handoff, tokens, quick copy.",
    placeholder: "#FFFFFF",
    example: "#0F172A",
    syntax: "a hex color like #FFFFFF or #FFF",
    tokens: ["#RGB", "#RRGGBB", "#RRGGBBAA"],
  },
  rgb: {
    label: "RGB",
    description: "Good for runtime values, canvas, dynamic UI.",
    placeholder: "255 255 255",
    example: "15 23 42",
    syntax: "three RGB values like 255 255 255 or rgb(255 255 255)",
    tokens: ["R 0-255", "G 0-255", "B 0-255", "Alpha optional"],
  },
  hsl: {
    label: "HSL",
    description: "Nice for tweaking hue, saturation, lightness.",
    placeholder: "0.0 0.0% 100.0%",
    example: "222 47.4% 11.2%",
    syntax: "hue, saturation, and lightness like 222 47.4% 11.2%",
    tokens: ["Hue any deg", "Sat 0-100%", "Light 0-100%"],
  },
  oklch: {
    label: "OKLCH",
    description: "Perceptual format for modern design systems.",
    placeholder: "1.0000 0.0000 0.00",
    example: "0.257 0.046 262.3",
    syntax: "lightness, chroma, and hue like 0.257 0.046 262.3",
    tokens: ["L 0-1", "C >= 0", "H 0-360"],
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

const FORMAT_SUGGESTIONS: Record<Format, readonly string[]> = {
  hex: ["#0F172A", "#FFFFFF", "#E11D48"],
  rgb: ["15 23 42", "255 255 255", "225 29 72"],
  hsl: ["222 47.4% 11.2%", "0 0% 100%", "343 77.2% 49.8%"],
  oklch: ["0.257 0.046 262.3", "1.0000 0.0000 0.00", "0.5777 0.2292 23.54"],
}

function parseNumericParts(text: string): number[] {
  return (text.match(/-?\d*\.?\d+/g) ?? [])
    .map((part) => Number(part))
    .filter((part) => Number.isFinite(part))
}

function sanitizeInputForFormat(text: string, inputType: Format): string {
  if (!text) return text

  if (inputType === "hex") {
    const raw = text.trim().replace(/[^#\da-f]/gi, "")
    const body = raw.replace(/#/g, "").toUpperCase().slice(0, 8)
    return body ? `#${body}` : raw.startsWith("#") ? "#" : ""
  }

  if (inputType === "rgb") {
    return text
      .replace(/rgba?\(/gi, "")
      .replace(/[),/]/g, " ")
      .replace(/\s+/g, " ")
      .trimStart()
  }

  if (inputType === "hsl") {
    return text
      .replace(/hsla?\(/gi, "")
      .replace(/[),/]/g, " ")
      .replace(/\s+/g, " ")
      .trimStart()
  }

  return text
    .replace(/oklch\(/gi, "")
    .replace(/[),/]/g, " ")
    .replace(/\s+/g, " ")
    .trimStart()
}

function validateColorInput(
  text: string,
  inputType: Format,
  normalizedValue?: string
): { state: ValidationState; message: string } {
  const trimmed = text.trim()
  if (!trimmed) {
    return {
      state: "empty",
      message: `Enter ${FORMAT_DETAILS[inputType].label} input. Example: ${FORMAT_DETAILS[inputType].example}.`,
    }
  }

  if (inputType === "hex") {
    if (!trimmed.startsWith("#")) {
      return {
        state: "invalid",
        message: "HEX should start with #.",
      }
    }

    if (!/^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.test(trimmed)) {
      return {
        state: "invalid",
        message: "HEX accepts 3, 4, 6, 8 digits only.",
      }
    }
  }

  if (inputType === "rgb") {
    const values = parseNumericParts(trimmed)
    if (values.length < 3 || values.length > 4) {
      return {
        state: "invalid",
        message: "RGB needs 3 channels. Optional 4th = alpha.",
      }
    }

    const [r, g, b, alpha] = values
    if ([r, g, b].some((value) => value < 0 || value > 255)) {
      return {
        state: "invalid",
        message: "RGB channels must stay between 0 and 255.",
      }
    }
    if (alpha !== undefined && (alpha < 0 || alpha > 255)) {
      return {
        state: "invalid",
        message: "RGB alpha must stay between 0 and 255.",
      }
    }
  }

  if (inputType === "hsl") {
    const values = parseNumericParts(trimmed)
    if (values.length !== 3) {
      return {
        state: "invalid",
        message: "HSL needs hue, saturation, lightness.",
      }
    }
    if (!trimmed.includes("%")) {
      return {
        state: "invalid",
        message: "HSL saturation, lightness should include %.",
      }
    }
    if (values[1] < 0 || values[1] > 100 || values[2] < 0 || values[2] > 100) {
      return {
        state: "invalid",
        message: "HSL saturation, lightness must stay between 0% and 100%.",
      }
    }
  }

  if (inputType === "oklch") {
    const values = parseNumericParts(trimmed)
    if (values.length !== 3) {
      return {
        state: "invalid",
        message: "OKLCH needs lightness, chroma, hue.",
      }
    }
    const [L, C, H] = values
    if (L < 0 || L > 1) {
      return {
        state: "invalid",
        message: "OKLCH lightness must stay between 0 and 1.",
      }
    }
    if (C < 0) {
      return {
        state: "invalid",
        message: "OKLCH chroma cannot be negative.",
      }
    }
    if (H < 0 || H > 360) {
      return {
        state: "invalid",
        message: "OKLCH hue must stay between 0 and 360.",
      }
    }
  }

  if (!normalizedValue) {
    return {
      state: "invalid",
      message: `Expected ${FORMAT_DETAILS[inputType].syntax}.`,
    }
  }

  if (trimmed !== normalizedValue) {
    return {
      state: "valid",
      message: `Valid ${FORMAT_DETAILS[inputType].label}. Press Enter to normalize spacing/format.`,
    }
  }

  return {
    state: "valid",
    message: `Valid ${FORMAT_DETAILS[inputType].label}. Format clean.`,
  }
}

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

  const normalizedInput = React.useMemo(
    () => (hex ? getInputValue(inputType, hex) : undefined),
    [hex, inputType]
  )
  const validation = React.useMemo(
    () => validateColorInput(inputText, inputType, normalizedInput),
    [inputText, inputType, normalizedInput]
  )
  const inputSuggestions = FORMAT_SUGGESTIONS[inputType]

  const handleInputChange = React.useCallback(
    (value: string) => {
      setInputText(sanitizeInputForFormat(value, inputType))
    },
    [inputType]
  )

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
    if (hex && validation.state === "valid") {
      setInputText(getInputValue(inputType, hex))
    }
  }, [hex, inputType, validation.state])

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
              <div className="space-y-6">
                <div className="space-y-3">
                    <div className="space-y-1">
                      <Label className="text-sm font-medium">
                        Input Format
                      </Label>
                      <p className="text-muted-foreground text-xs">
                        Pick format. Same color preserved on switch.
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {(Object.entries(FORMAT_DETAILS) as [Format, (typeof FORMAT_DETAILS)[Format]][]).map(
                        ([format, details]) => {
                          const active = format === inputType
                          return (
                            <button
                              key={format}
                              type="button"
                              onClick={() => handleFormatChange(format)}
                              className={cn(
                                "rounded-2xl border p-4 text-left transition-all",
                                active
                                  ? "border-primary bg-primary/5 ring-primary/20 shadow-sm ring-2"
                                  : "bg-muted/30 hover:border-primary/40 hover:bg-muted/60"
                              )}
                              aria-pressed={active}
                            >
                              <div className="flex items-center justify-between gap-3">
                                <span className="text-sm font-semibold">
                                  {details.label}
                                </span>
                                <span
                                  className={cn(
                                    "h-2.5 w-2.5 rounded-full",
                                    active ? "bg-primary" : "bg-muted-foreground/30"
                                  )}
                                  aria-hidden="true"
                                />
                              </div>
                              <p className="text-muted-foreground mt-2 text-xs leading-5">
                                {details.description}
                              </p>
                            </button>
                          )
                        }
                      )}
                    </div>
                  </div>

                <div className="from-background to-muted/30 space-y-5 rounded-2xl border bg-linear-to-br p-4 sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <Label htmlFor="color-input" className="text-sm font-medium">
                        Color Value
                      </Label>
                      <p className="text-muted-foreground text-xs">
                        {formatDetails.syntax}
                      </p>
                    </div>
                    <div
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium",
                        validation.state === "valid" &&
                          "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
                        validation.state === "invalid" &&
                          "bg-destructive/10 text-destructive",
                        validation.state === "empty" &&
                          "bg-muted text-muted-foreground"
                      )}
                    >
                      {validation.state === "valid" ? (
                        <CheckCircle2 className="size-3.5" />
                      ) : validation.state === "invalid" ? (
                        <AlertCircle className="size-3.5" />
                      ) : (
                        <span className="bg-muted-foreground/50 size-2 rounded-full" />
                      )}
                      <span>
                        {validation.state === "valid"
                          ? "Valid"
                          : validation.state === "invalid"
                            ? "Needs fix"
                            : "Waiting"}
                      </span>
                    </div>
                  </div>

                  <div className="grid gap-4 w-full lg:grid-cols-[320px_minmax(0,1fr)] lg:items-center">
                    <div className="space-y-2">
                      <ColorPicker
                        value={hex ?? DEFAULT_HEX}
                        onChange={applyHexToCurrentFormat}
                        showValueLabel={false}
                        className="h-24 w-full rounded-2xl border-0 shadow-inner"
                      />
                      <p className="text-muted-foreground px-1 text-xs">
                        Click preview to open picker.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="relative w-full">
                        <Input
                          id="color-input"
                          type="text"
                          value={inputText}
                          onChange={(e) => handleInputChange(e.target.value)}
                          onBlur={handleInputBlur}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault()
                              handleNormalize()
                            }
                          }}
                          onPaste={(e) => {
                            const pasted = e.clipboardData.getData("text")
                            if (!pasted) return
                            e.preventDefault()
                            handleInputChange(pasted)
                          }}
                          className="h-14 rounded-[1.25rem] pr-12 font-mono text-base shadow-sm"
                          placeholder={formatDetails.placeholder}
                          spellCheck={false}
                          autoComplete="off"
                          list={`color-input-suggestions-${inputType}`}
                          aria-invalid={
                            validation.state === "invalid" ? true : undefined
                          }
                        />
                        <datalist id={`color-input-suggestions-${inputType}`}>
                          {inputSuggestions.map((value) => (
                            <option key={value} value={value} />
                          ))}
                        </datalist>
                        <Button
                          type="button"
                          size="icon"
                          variant="ghost"
                          onClick={handleRandom}
                          className="absolute top-1/2 right-2 h-10 w-10 -translate-y-1/2 rounded-xl"
                          aria-label="Random color"
                          title="Random color"
                        >
                          <ShuffleIcon className="size-4" />
                        </Button>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {formatDetails.tokens.map((token) => (
                          <span
                            key={token}
                            className="bg-background text-muted-foreground rounded-full border px-2.5 py-1 text-[11px]"
                          >
                            {token}
                          </span>
                        ))}
                      </div>

                      <p
                        className={cn(
                          "text-xs lg:-mt-2",
                          validation.state === "valid" &&
                            "text-emerald-600 dark:text-emerald-400",
                          validation.state === "invalid" && "text-destructive",
                          validation.state === "empty" &&
                            "text-muted-foreground"
                        )}
                      >
                        {validation.message}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button type="button" variant="outline" onClick={handlePaste}>
                    Paste
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleNormalize}
                  >
                    Format value
                  </Button>
                  <Button type="button" variant="outline" onClick={handleReset}>
                    Reset
                  </Button>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">
                      Quick Examples
                    </Label>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_COLORS.map((color) => (
                      <Button
                        key={color.hex}
                        type="button"
                        variant="outline"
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
