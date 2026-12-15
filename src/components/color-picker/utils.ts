import {
  formatHex,
  hsl,
  oklch,
  parse,
  rgb,
  type Hsl,
  type Oklch,
  type Rgb,
} from "culori"

const round255 = (v: number) => (v * 255 + 0.5) | 0

function parseToRgb(hexOrStr: string): Rgb | null {
  const color = parse(hexOrStr)
  return color && color.mode === "rgb" ? (color as Rgb) : null
}

function wrapColorFunction(
  fnName: "rgb" | "hsl" | "oklch",
  value: string
): string {
  const trimmed = value.trim()
  if (!trimmed) return trimmed
  return trimmed.toLowerCase().startsWith(`${fnName}(`)
    ? trimmed
    : `${fnName}(${trimmed})`
}

export function hexToRgb(
  hex: string
): [number, number, number, number?] | null {
  const c = parseToRgb(hex)
  if (!c) return null
  const { r, g, b, alpha } = c
  const tuple: [number, number, number, number?] = [
    round255(r),
    round255(g),
    round255(b),
  ]
  if (alpha !== undefined && alpha < 1) tuple.push(round255(alpha))
  return tuple
}

export function rgbToHex(r: number, g: number, b: number, a?: number): string {
  const color: Rgb =
    a !== undefined
      ? { mode: "rgb", r: r / 255, g: g / 255, b: b / 255, alpha: a / 255 }
      : { mode: "rgb", r: r / 255, g: g / 255, b: b / 255 }

  return formatHex(color).toUpperCase()
}

export function rgbToHsl(
  r: number,
  g: number,
  b: number
): [number, number, number] {
  const {
    h = 0,
    s = 0,
    l = 0,
  } = hsl({ mode: "rgb", r: r / 255, g: g / 255, b: b / 255 })
  return [h, s, l]
}

export function hslToRgb(
  h: number,
  s: number,
  l: number
): [number, number, number] {
  const { r = 0, g = 0, b = 0 } = rgb({ mode: "hsl", h, s, l })
  return [round255(r), round255(g), round255(b)]
}

export function hexToRgbString(hex: string): string | null {
  const c = parseToRgb(hex)
  if (!c) return null
  const { r, g, b, alpha } = c
  const parts = [r, g, b].map((v) => round255(v))
  if (alpha !== undefined && alpha < 1) parts.push(round255(alpha))
  return parts.join(" ")
}

export function hexToHslString(hex: string): string | null {
  const c = parseToRgb(hex)
  if (!c) return null
  const { h = 0, s = 0, l = 0 } = hsl(c)
  return `${h.toFixed(1)} ${(s * 100).toFixed(1)}% ${(l * 100).toFixed(1)}%`
}

export function hexToOklchString(hex: string): string | null {
  const c = parseToRgb(hex)
  if (!c) return null
  const { l, c: chroma, h } = oklch(c)
  const hue = !h || chroma <= 1e-6 ? 0 : h
  return `${l.toFixed(4)} ${chroma.toFixed(4)} ${hue.toFixed(2)}`
}

export function parseHexString(hexStr: string): string | null {
  const c = parseToRgb(hexStr)
  return c ? formatHex(c).toUpperCase() : null
}

export function parseRgbString(
  str: string
): [number, number, number, number?] | null {
  const c = parseToRgb(wrapColorFunction("rgb", str))
  if (!c) return null
  const { r, g, b, alpha } = c
  const tuple: [number, number, number, number?] = [
    round255(r),
    round255(g),
    round255(b),
  ]
  if (alpha !== undefined && alpha < 1) tuple.push(round255(alpha))
  return tuple
}

export function parseHslString(str: string): [number, number, number] | null {
  const color = parse(wrapColorFunction("hsl", str))
  if (!color || color.mode !== "hsl") return null
  const { h = 0, s = 0, l = 0 } = color as Hsl
  return [h, s, l]
}

export function parseOklchString(str: string): [number, number, number] | null {
  const color = parse(wrapColorFunction("oklch", str))
  if (!color || color.mode !== "oklch") return null
  const { l = 0, c = 0, h = 0 } = color as Oklch
  return [l, c, h]
}

export function oklchToOklab(
  L: number,
  C: number,
  H: number
): [number, number, number] {
  const hRad = (H * Math.PI) / 180
  return [L, C * Math.cos(hRad), C * Math.sin(hRad)]
}

export function oklabToRgb(
  L: number,
  a: number,
  b: number
): [number, number, number] {
  const c = rgb({ mode: "oklab", l: L, a, b })
  if (!c) return [0, 0, 0]
  return [round255(c.r ?? 0), round255(c.g ?? 0), round255(c.b ?? 0)]
}

export function getInputValue(inputType: string, value: string): string {
  switch (inputType) {
    case "hex":
      return parseHexString(value) ?? value
    case "rgb":
      return hexToRgbString(value) ?? value
    case "hsl":
      return hexToHslString(value) ?? value
    case "oklch":
      return hexToOklchString(value) ?? value
    default:
      return value
  }
}

export function getReadableTextColor(value: string): string {
  const c = parseToRgb(value)
  if (!c) return "#171717"
  const channel = (v: number) =>
    v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  const luminance =
    0.2126 * channel(c.r) + 0.7152 * channel(c.g) + 0.0722 * channel(c.b)
  return luminance > 0.2 ? "#171717" : "#ffffff"
}
