import * as React from "react"
import { ChevronRightIcon } from "lucide-react"
import { HexColorPicker } from "react-colorful"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { notifyError } from "@/components/toast"

import {
  getInputValue,
  getReadableTextColor,
  hslToRgb,
  oklabToRgb,
  oklchToOklab,
  parseHexString,
  parseHslString,
  parseOklchString,
  parseRgbString,
  rgbToHex,
} from "./utils"

interface ColorPickerProps {
  value?: string
  onChange?: (value: string) => void
  disabled?: boolean
  className?: string
  contentClassName?: string
  showValueLabel?: boolean
}

function ColorPicker({
  value = "#ffffff",
  onChange,
  disabled = false,
  className,
  contentClassName,
  showValueLabel = true,
}: ColorPickerProps) {
  const [open, setOpen] = React.useState(false)
  const [inputType, setInputType] = React.useState<
    "hex" | "rgb" | "hsl" | "oklch"
  >("hex")
  const [draftText, setDraftText] = React.useState<string | null>(null)
  const inputText = draftText ?? (getInputValue(inputType, value) || "")

  const setInputText = React.useCallback((nextValue: string) => {
    setDraftText(nextValue)
  }, [])

  const resetInputText = React.useCallback(() => {
    setDraftText(null)
  }, [])

  const updateInputType = React.useCallback(
    (nextType: "hex" | "rgb" | "hsl" | "oklch") => {
      setInputType(nextType)
      resetInputText()
    },
    [resetInputText]
  )

  const parseToHex = React.useCallback(
    (text: string): string | undefined => {
      const trimmed = text.trim()
      if (inputType === "hex") {
        return parseHexString(trimmed) || undefined
      }
      if (inputType === "rgb") {
        const rgb = parseRgbString(trimmed)
        return rgb ? rgbToHex(rgb[0], rgb[1], rgb[2], rgb[3]) : undefined
      }
      if (inputType === "hsl") {
        const hsl = parseHslString(trimmed)
        if (!hsl) return undefined
        const rgb = hslToRgb(...hsl)
        return rgbToHex(rgb[0], rgb[1], rgb[2])
      }
      if (inputType === "oklch") {
        const oklch = parseOklchString(trimmed)
        if (!oklch) return undefined
        const [L, C, H] = oklch
        const [L_ok, a, b] = oklchToOklab(L, C, H)
        const rgb = oklabToRgb(L_ok, a, b)
        return rgbToHex(rgb[0], rgb[1], rgb[2])
      }
      return undefined
    },
    [inputType]
  )

  const commitInputIfValid = React.useCallback(() => {
    const hex = parseToHex(inputText)
    if (hex) {
      resetInputText()
      onChange?.(hex)
    } else {
      notifyError({
        title: "Invalid color",
        description: `'${inputText}' is not a valid color for the selected format.`,
      })
    }
  }, [inputText, parseToHex, onChange, resetInputText])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setInputText(val)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(
            "focus-visible:ring-ring relative block h-20 w-full cursor-pointer overflow-hidden rounded-md border focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          style={{ backgroundColor: value }}
          disabled={disabled}
          aria-label={`Select color, current color is ${value}`}
        >
          {showValueLabel && (
            <span
              className="absolute inset-0 flex items-center justify-center font-mono text-sm font-medium uppercase"
              style={{ color: getReadableTextColor(value) }}
            >
              {value}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className={cn(
          "z-40 w-[min(22rem,calc(100vw-2rem))] p-0",
          contentClassName
        )}
      >
        <div className="flex flex-col gap-4 p-4">
          <HexColorPicker
            color={value}
            onChange={(newColor) => {
              resetInputText()
              onChange?.(newColor)
            }}
            aria-disabled={disabled}
            className="min-w-full"
          />
          <div className="flex items-center gap-2">
            <Select
              value={inputType}
              onValueChange={(value) =>
                updateInputType(value as "hex" | "rgb" | "hsl" | "oklch")
              }
              disabled={disabled}
            >
              <SelectTrigger className="w-[100px]">
                <SelectValue placeholder="Select input type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hex">HEX</SelectItem>
                <SelectItem value="rgb">RGB</SelectItem>
                <SelectItem value="hsl">HSL</SelectItem>
                <SelectItem value="oklch">OKLCH</SelectItem>
              </SelectContent>
            </Select>
            <div className="relative w-full">
              <Input
                type="text"
                value={inputText}
                onChange={handleInputChange}
                disabled={disabled}
                className="w-full pr-10 uppercase"
                placeholder={
                  inputType === "hex"
                    ? "#FFFFFF"
                    : inputType === "rgb"
                      ? "255 255 255"
                      : inputType === "hsl"
                        ? "0.0 0.0% 100.0%"
                        : "1 0 0"
                }
                aria-label="Color input"
                maxLength={inputType === "hex" ? 7 : 20}
                spellCheck={false}
                autoComplete="off"
              />
              <Button
                type="button"
                onClick={commitInputIfValid}
                disabled={disabled}
                className="absolute top-1/2 right-1 h-7 w-7 -translate-y-1/2 p-0"
                aria-label="Apply color"
                title="Apply color"
                variant="outline"
                size="icon"
              >
                <ChevronRightIcon />
              </Button>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

ColorPicker.displayName = "ColorPicker"

export { ColorPicker }
