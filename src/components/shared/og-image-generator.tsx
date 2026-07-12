"use client"

import * as React from "react"
import { siteConfig } from "@/config"
import { calculateSizes, drawRoundedRect, loadFonts } from "@/utils"
import CanvasToSVG from "@/utils/canvas-to-svg"
import { zodResolver } from "@hookform/resolvers/zod"
import { saveAs } from "file-saver"
import JSZip from "jszip"
import { Loader2Icon, ShuffleIcon } from "lucide-react"
import { useForm, UseFormReturn, useWatch } from "react-hook-form"
import { useDebouncedCallback } from "use-debounce"

import { LogoFormSchema, logoFormSchema } from "@/lib/schema"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Banner } from "@/components/banner"
import { ColorPicker } from "@/components/color-picker"
import { CustomImage } from "@/components/custom-image"
import { FontsSelection } from "@/components/fonts-selection"
import { notifyError } from "@/components/toast"

import Fonts from "../../../public/fonts.json"

const generateRandomColor = (useWhiteBias = true): string => {
  if (useWhiteBias && Math.random() < 0.8) return "#FFFFFF"
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, "0")}`
}

const DEFAULT_VALUES: LogoFormSchema = {
  logoText: "F",
  logoColor: "#FFE8F5",
  bannerText: "Favique.com",
  bannerColor: "#8000FF",
  logoBackgroundColor: "#8000FF",
  bannerBackgroundColor: "#FFE8F5",
  fontFamily: "Leckerli One",
  fontWeight: "Regular 400 Normal",
  logoRoundness: 15,
}

const ogSteps = [
  "Configure the preview text and layout",
  "Adjust colors, typography, and roundness",
  "Download the generated Open Graph assets",
] as const

const logoSteps = [
  "Enter logo text",
  "Adjust colors, typography, and roundness",
  "Download PNG and SVG logo assets",
] as const

interface BrandImageGeneratorProps {
  mode?: "og" | "logo"
}

export function OgImageGenerator({ mode = "og" }: BrandImageGeneratorProps) {
  const isLogo = mode === "logo"
  const [files, setFiles] = React.useState<{
    img: string | null
    svg: string | null
  }>({
    img: null,
    svg: null,
  })
  const [loading, setLoading] = React.useState(false)
  const [randomizing, setRandomizing] = React.useState(false)

  const form = useForm<LogoFormSchema>({
    resolver: zodResolver(logoFormSchema),
    defaultValues: DEFAULT_VALUES,
  }) as UseFormReturn<LogoFormSchema>
  const formValues = useWatch({ control: form.control })
  const hasSyncedFormValues = React.useRef(false)
  const skipNextFormSync = React.useRef(false)
  const canvasUpdateId = React.useRef(0)
  const selectedFontFamily = useWatch({
    control: form.control,
    name: "fontFamily",
  })

  const fontVariants = React.useMemo(
    () =>
      Fonts.find((font) => font.family === selectedFontFamily)?.variants || [],
    [selectedFontFamily]
  )

  const generateRandomLogo = React.useCallback(() => {
    if (!Fonts.length) return DEFAULT_VALUES

    const randomFontFamily =
      Fonts[Math.floor(Math.random() * Fonts.length)].family

    return {
      ...DEFAULT_VALUES,
      logoColor: generateRandomColor(),
      bannerColor: generateRandomColor(),
      logoBackgroundColor: generateRandomColor(false),
      bannerBackgroundColor: generateRandomColor(false),
      logoRoundness: Math.floor(Math.random() * 101),
      fontFamily: randomFontFamily || DEFAULT_VALUES.fontFamily,
      fontWeight:
        Fonts.find((font) => font.family === randomFontFamily)?.variants[0]
          ?.name || DEFAULT_VALUES.fontWeight,
    }
  }, [])

  const onSubmit = async (data: LogoFormSchema) => {
    const { fontWeight } = data

    if (!files.img || !files.svg) {
      return notifyError({
        title: "Image not generated",
        description: "Please generate the image before downloading.",
      })
    }

    try {
      setLoading(true)
      const zip = new JSZip()

      const selectedFontWeight = fontVariants.find((v) => v.name === fontWeight)

      const fontInfo = Fonts.find((font) => font.family === selectedFontFamily)
      const fontAuthor = "Unknown"
      const fontSource =
        fontInfo?.variants?.find((v) => v.name === selectedFontWeight?.name)
          ?.url || "Unknown"
      const fontLicense = "Unknown"
      const fontTitle = fontInfo?.family || "Unknown"
      const assetType = isLogo ? "logo" : "Open Graph image"
      const fontText = `This ${assetType} was generated using the following font:\n\n- Font Title: ${fontTitle}\n- Font Author: ${fontAuthor}\n- Font Source: ${fontSource}\n- Font License: ${fontLicense}`
      zip.file("about.txt", fontText)

      const imgName = isLogo ? "logo" : "og-image"

      const imgBlob = await fetch(files.img).then((res) => res.blob())

      zip.file(`${imgName}.png`, imgBlob)

      zip.file(`${imgName}.svg`, files.svg)

      const zipBlob = await zip.generateAsync({ type: "blob" })
      saveAs(zipBlob, `${siteConfig.name}-${imgName}.zip`)
    } catch (error) {
      console.error(
        `${isLogo ? "Logo" : "Open Graph image"} pack generation failed`,
        error
      )
      notifyError({
        title: `Error generating ${isLogo ? "logo" : "Open Graph image"}`,
        description:
          "The browser could not create the ZIP. Check storage access, then retry.",
      })
    } finally {
      setLoading(false)
    }
  }

  const updateCanvas = React.useCallback(async () => {
    const updateId = ++canvasUpdateId.current

    const performUpdate = async () => {
      const data = form.getValues()

      const currentFont = Fonts.find((font) => font.family === data.fontFamily)
      const selectedFont = currentFont?.variants.find(
        (v) => v.name === data.fontWeight
      )

      if (!selectedFont) return

      const [, weight, style] = selectedFont.name.split(" ")

      const canvas = document.createElement("canvas")

      if (!canvas) return
      const ctx = canvas.getContext("2d")
      if (!ctx) return

      const width = isLogo ? 512 : 500
      const height = isLogo ? 512 : 300
      canvas.width = width * 2
      canvas.height = height * 2
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.scale(2, 2)

      ctx.clearRect(0, 0, width, height)
      if (!isLogo) {
        ctx.fillStyle = data.bannerBackgroundColor
        ctx.fillRect(0, 0, width, height)
      }

      await loadFonts({
        families: [data.fontFamily],
      })

      if (isLogo) {
        const padding = 32
        const size = width - padding * 2
        const cornerRadius = Math.min(data.logoRoundness * 2, size / 2)

        drawRoundedRect(ctx, padding, padding, size, size, cornerRadius)
        ctx.fillStyle = data.logoBackgroundColor
        ctx.fill()

        ctx.fillStyle = data.logoColor
        let fontSize = Math.round(size * 0.55)
        ctx.font = `${style} ${weight} ${fontSize}px ${data.fontFamily}`
        const maxTextWidth = size * 0.78
        const measuredWidth = ctx.measureText(data.logoText).width
        if (measuredWidth > maxTextWidth) {
          fontSize = Math.max(
            24,
            Math.floor(fontSize * (maxTextWidth / measuredWidth))
          )
          ctx.font = `${style} ${weight} ${fontSize}px ${data.fontFamily}`
        }
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        ctx.fillText(data.logoText, width / 2, height / 2)

        const exporter = new CanvasToSVG(canvas)
        const svgData = exporter.toSVGWithFullScreen()
        if (updateId !== canvasUpdateId.current) return
        setFiles({ img: canvas.toDataURL("image/png"), svg: svgData })
        return
      }

      const paddingBetween = 20
      const { fontSize, logoRadius } = calculateSizes(
        ctx,
        data,
        width,
        height,
        paddingBetween,
        style,
        weight
      )

      ctx.font = `${style} ${weight} ${fontSize}px ${data.fontFamily}`
      const bannerTextWidth = ctx.measureText(data.bannerText).width

      const logoWidth = logoRadius * 2
      const totalContentWidth = logoWidth + paddingBetween + bannerTextWidth
      const startX = (width - totalContentWidth) / 2
      const centerY = height / 2

      const logoX = startX + logoRadius
      const cornerRadius = Math.min(data.logoRoundness, logoRadius)

      drawRoundedRect(
        ctx,
        logoX - logoRadius,
        centerY - logoRadius,
        logoWidth,
        logoWidth,
        cornerRadius
      )
      ctx.fillStyle = data.logoBackgroundColor
      ctx.fill()

      ctx.fillStyle = data.logoColor
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText(data.logoText, logoX, centerY)

      const bannerTextX = logoX + logoRadius + paddingBetween
      ctx.fillStyle = data.bannerColor
      ctx.textAlign = "left"
      ctx.fillText(data.bannerText, bannerTextX, centerY)

      const exporter = new CanvasToSVG(canvas)
      const svgData = exporter.toSVGWithFullScreen()

      // A slower font load from an older change must not replace newer output.
      if (updateId !== canvasUpdateId.current) return

      setFiles({
        img: canvas.toDataURL("image/png"),
        svg: svgData,
      })
    }

    await performUpdate()
  }, [form, isLogo])

  const debouncedUpdateCanvas = useDebouncedCallback(updateCanvas, 150)

  const handleRandomize = React.useCallback(async () => {
    if (randomizing) return

    setRandomizing(true)

    try {
      const randomValues = generateRandomLogo()

      skipNextFormSync.current = true
      Object.entries(randomValues).forEach(([key, value]) => {
        form.setValue(key as keyof LogoFormSchema, value, {
          shouldDirty: true,
          shouldTouch: false,
          shouldValidate: false,
        })
      })

      debouncedUpdateCanvas.cancel()
      await updateCanvas()
    } finally {
      setRandomizing(false)
    }
  }, [
    debouncedUpdateCanvas,
    form,
    generateRandomLogo,
    updateCanvas,
    randomizing,
  ])

  React.useEffect(() => {
    form.reset(generateRandomLogo())
  }, [form, generateRandomLogo])

  React.useEffect(() => {
    const currentFontFamily = form.getValues("fontFamily")
    const currentFontWeight = form.getValues("fontWeight")

    const fontInfo = Fonts.find((font) => font.family === currentFontFamily)
    const availableVariants = fontInfo?.variants || []

    const isCurrentWeightAvailable = availableVariants.some(
      (variant) => variant.name === currentFontWeight
    )

    if (!isCurrentWeightAvailable && availableVariants.length > 0) {
      form.setValue("fontWeight", availableVariants[0].name, {
        shouldDirty: true,
        shouldTouch: true,
        shouldValidate: true,
      })
    }
  }, [selectedFontFamily, form])

  React.useEffect(() => {
    if (typeof window === "undefined") return

    updateCanvas()
  }, [updateCanvas])

  React.useEffect(() => {
    if (typeof window === "undefined") return

    if (!hasSyncedFormValues.current) {
      hasSyncedFormValues.current = true
      return
    }

    if (skipNextFormSync.current) {
      skipNextFormSync.current = false
      return
    }

    debouncedUpdateCanvas()
  }, [debouncedUpdateCanvas, formValues])

  return (
    <div className="space-y-4 pb-2 md:space-y-6 lg:space-y-8">
      <Banner
        label={isLogo ? "Logo Generator" : "Open Graph Image Generator"}
        title={
          isLogo
            ? "Create a custom logo from text."
            : "Create a branded social preview image."
        }
        description={
          isLogo
            ? "Customize text, colors, typography, and roundness. Export your logo as PNG and SVG."
            : "Customize text, colors, typography, and roundness. Export your Open Graph image as PNG and SVG."
        }
        steps={[...(isLogo ? logoSteps : ogSteps)]}
      />
      <div className="mx-auto w-full max-w-7xl">
        <div className="mx-4 flex-col space-y-8 xl:mx-0">
          <Card className="w-full border-none">
            <CardHeader>
              <CardTitle className="text-xl font-bold md:text-2xl">
                {isLogo ? "Logo Generator" : "Open Graph Image Generator"}
              </CardTitle>
              <CardDescription className="text-sm">
                {isLogo
                  ? "Configure your logo, then download it as PNG and SVG."
                  : "Configure your social preview, then download it as PNG and SVG."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="grid grid-cols-1 gap-8 lg:h-[32rem] lg:grid-cols-3 lg:items-stretch lg:overflow-hidden"
                >
                  <ScrollArea className="order-2 lg:order-1 lg:h-full lg:min-h-0">
                    <div className="grid grid-cols-1 gap-6 pr-4 pb-1">
                      {!isLogo && (
                        <>
                          <FormField
                            control={form.control}
                            name="bannerText"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Banner Text</FormLabel>
                                <FormControl>
                                  <Input
                                    type="text"
                                    placeholder="Banner Text"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="bannerColor"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Banner Color</FormLabel>
                                <FormControl>
                                  <ColorPicker {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="bannerBackgroundColor"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Banner Background Color</FormLabel>
                                <FormControl>
                                  <ColorPicker {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </>
                      )}
                      <FormField
                        control={form.control}
                        name="logoText"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Logo Text</FormLabel>
                            <FormControl>
                              <Input
                                type="text"
                                placeholder="Logo Text"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="logoColor"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Logo Color</FormLabel>
                            <FormControl>
                              <ColorPicker {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="logoBackgroundColor"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Logo Background Color</FormLabel>
                            <FormControl>
                              <ColorPicker {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="logoRoundness"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              Background Roundness: {field.value}px
                            </FormLabel>
                            <FormControl>
                              <Slider
                                max={100}
                                step={1}
                                value={[field.value]}
                                onValueChange={(value) => {
                                  field.onChange(value[0])
                                }}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="fontFamily"
                        render={({ field }) => {
                          return (
                            <FormItem>
                              <FormLabel>Font Family</FormLabel>
                              <FormControl>
                                <FontsSelection
                                  value={field.value}
                                  onValueChange={(value) =>
                                    field.onChange(value)
                                  }
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )
                        }}
                      />
                      <FormField
                        control={form.control}
                        name="fontWeight"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Font Weight</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              value={field.value}
                              disabled={fontVariants.length === 0}
                            >
                              <FormControl>
                                <SelectTrigger className="w-full">
                                  <SelectValue placeholder="Select font weight" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {fontVariants.map((variant) => (
                                  <SelectItem
                                    key={variant.name}
                                    value={variant.name}
                                  >
                                    {variant.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </ScrollArea>
                  <div className="order-1 col-span-1 space-y-4 lg:order-2 lg:col-span-2 lg:flex lg:min-h-0 lg:flex-col lg:overflow-y-auto">
                    <div
                      className={
                        isLogo
                          ? "mx-auto flex aspect-square w-full max-w-lg items-center justify-center overflow-hidden rounded-md border"
                          : "flex w-full items-center justify-center overflow-hidden rounded-md border lg:min-h-0 lg:flex-1"
                      }
                    >
                      {files.svg ? (
                        <CustomImage
                          src={`data:image/svg+xml;base64,${btoa(files.svg)}`}
                          alt={
                            isLogo
                              ? "Generated logo"
                              : "Generated Open Graph image"
                          }
                          className="h-full w-full object-contain"
                          width={isLogo ? 512 : 1000}
                          height={isLogo ? 512 : 600}
                        />
                      ) : (
                        <div
                          className={`flex h-full w-full items-center justify-center rounded-md border ${isLogo ? "aspect-square" : "aspect-video"}`}
                        >
                          <p className="text-muted-foreground">
                            No image generated
                          </p>
                        </div>
                      )}
                    </div>
                    <div className="bg-card sticky bottom-0 flex justify-end gap-2">
                      <Button
                        variant="outline"
                        type="button"
                        onClick={handleRandomize}
                        disabled={
                          loading || randomizing || form.formState.isSubmitting
                        }
                      >
                        {randomizing ? (
                          <>
                            <Loader2Icon className="h-4 w-4 animate-spin" />
                            Randomizing...
                          </>
                        ) : (
                          <>
                            <ShuffleIcon className="h-4 w-4" />
                            Randomize
                          </>
                        )}
                      </Button>
                      <Button type="submit" disabled={loading}>
                        {loading ? (
                          <>
                            <Loader2Icon className="h-4 w-4 animate-spin" />
                            Creating pack…
                          </>
                        ) : isLogo ? (
                          "Download logo pack"
                        ) : (
                          "Download OG image pack"
                        )}
                      </Button>
                    </div>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
