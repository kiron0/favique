"use client"

import * as React from "react"
import { Loader2Icon } from "lucide-react"

import {
  defaultFaviconDownloads,
  faviconDownloadOptions,
  useFaviconGenerator,
} from "@/hooks/use-favicon-generator"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
import { DownloadSplitButton } from "@/components/download-split-button"
import { FaviconPreview } from "@/components/favicon-preview"
import { FontsSelection } from "@/components/fonts-selection"
import { Installation } from "@/components/installation"
import { ToolShell } from "@/components/tool-shell"

const steps = [
  "Enter the text you want to use",
  "Adjust fonts, colors, and roundness",
  "Download the generated favicon pack",
] as const

export function Generator() {
  const [selectedDownloads, setSelectedDownloads] = React.useState<string[]>([
    ...defaultFaviconDownloads,
  ])
  const [wantToAddSiteName, setWantToAddSiteName] = React.useState(false)
  const [manifest, setManifest] = React.useState({
    name: "",
    short_name: "",
  })
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)

  const { img, loading, form, fontVariants, generateFaviconPack } =
    useFaviconGenerator(canvasRef)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    generateFaviconPack(
      canvasRef.current,
      wantToAddSiteName ? manifest : undefined,
      selectedDownloads
    )
  }

  return (
    <div className="space-y-4 pb-2 md:space-y-6 lg:space-y-8">
      <Banner
        label="Favicon Generator"
        title="Generate a favicon from text."
        description="Quickly generate your favicon from text by selecting the text, fonts, and colors. Download your favicon in the most up-to-date formats."
        steps={[...steps]}
      />
      <div className="mx-auto w-full max-w-7xl space-y-20 px-4 xl:px-0">
        <ToolShell
          controls={
            <Card className="w-full border-none">
              <CardHeader>
                <CardTitle className="text-xl font-bold md:text-2xl">
                  Generate From Text
                </CardTitle>
                <CardDescription className="text-sm">
                  Generate a favicon from text by selecting the text, fonts, and
                  colors.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Form {...form}>
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="text"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Text</FormLabel>
                            <FormControl>
                              <Input
                                id="favicon-text"
                                type="text"
                                placeholder="F"
                                maxLength={3}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="cornerRadius"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              Background roundness: {field.value}px
                            </FormLabel>
                            <div>
                              <FormControl>
                                <Slider
                                  max={100}
                                  step={1}
                                  value={[field.value]}
                                  onValueChange={(value) =>
                                    field.onChange(value[0])
                                  }
                                />
                              </FormControl>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="backgroundColor"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Background Color</FormLabel>
                            <FormControl>
                              <ColorPicker {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="fontColor"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Text Color</FormLabel>
                            <FormControl>
                              <ColorPicker {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="fontSize"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Font size: {field.value}px</FormLabel>
                            <div>
                              <FormControl>
                                <Slider
                                  max={512}
                                  min={16}
                                  step={1}
                                  value={[field.value]}
                                  onValueChange={(value) =>
                                    field.onChange(value[0])
                                  }
                                />
                              </FormControl>
                            </div>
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
                                  <SelectItem key={variant} value={variant}>
                                    {variant}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="col-span-full space-y-6">
                        <div className="items-top flex space-x-2">
                          <Checkbox
                            id="want-to-add-site-name-generator"
                            className="size-5"
                            checked={wantToAddSiteName}
                            onCheckedChange={(value) =>
                              setWantToAddSiteName(value as boolean)
                            }
                          />
                          <div className="grid gap-1.5 leading-none">
                            <Label
                              htmlFor="want-to-add-site-name-generator"
                              className="cursor-pointer"
                            >
                              Add site name and short name to manifest
                            </Label>
                            <p className="text-muted-foreground text-xs">
                              This will add the site name and short name to the
                              web manifest file. If you don&apos;t want to add
                              it, leave it unchecked.
                            </p>
                          </div>
                        </div>
                        {wantToAddSiteName && (
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="site-name">Site Name</Label>
                              <Input
                                id="site-name"
                                type="text"
                                placeholder="Enter your site name"
                                maxLength={100}
                                value={manifest.name}
                                onChange={(e) =>
                                  setManifest((current) => ({
                                    ...current,
                                    name: e.target.value,
                                  }))
                                }
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="site-short-name">
                                Site Short Name
                              </Label>
                              <Input
                                id="site-short-name"
                                type="text"
                                placeholder="Enter your site short name"
                                maxLength={30}
                                value={manifest.short_name}
                                onChange={(e) =>
                                  setManifest((current) => ({
                                    ...current,
                                    short_name: e.target.value,
                                  }))
                                }
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
          }
          preview={<FaviconPreview src={img} />}
          action={
            <DownloadSplitButton
              className="w-full"
              disabled={loading || !img}
              loading={loading}
              options={faviconDownloadOptions}
              selected={selectedDownloads}
              onSelectedChange={setSelectedDownloads}
              onClick={() =>
                generateFaviconPack(
                  canvasRef.current,
                  wantToAddSiteName ? manifest : undefined,
                  selectedDownloads
                )
              }
            >
              {loading ? (
                <>
                  <Loader2Icon className="size-4 animate-spin" />
                  Creating pack…
                </>
              ) : (
                "Download favicon pack"
              )}
            </DownloadSplitButton>
          }
        />
        <Installation />
      </div>
    </div>
  )
}
