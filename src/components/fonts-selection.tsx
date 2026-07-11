"use client"

import * as React from "react"
import { CheckIcon, ChevronDownIcon, SearchIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

import ALL_FONTS from "../../public/fonts.json"

interface FontsSelectionProps {
  value: string
  onValueChange: (value: string) => void
}

const FONT_OPTIONS = ALL_FONTS.map((font) => ({
  family: font.family,
  searchValue: font.family.toLowerCase(),
}))

const LIST_HEIGHT = 320
const ITEM_HEIGHT = 40
const OVERSCAN = 8

export function FontsSelection({ value, onValueChange }: FontsSelectionProps) {
  const [open, setOpen] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [scrollTop, setScrollTop] = React.useState(0)
  const [manualActiveIndex, setManualActiveIndex] = React.useState(-1)

  const deferredQuery = React.useDeferredValue(searchQuery)
  const listRef = React.useRef<HTMLDivElement | null>(null)
  const listboxId = React.useId()

  const normalizedQuery = deferredQuery.trim().toLowerCase()

  const filteredFonts = React.useMemo(() => {
    if (!normalizedQuery) {
      return FONT_OPTIONS
    }

    return FONT_OPTIONS.filter((font) =>
      font.searchValue.includes(normalizedQuery)
    )
  }, [normalizedQuery])

  const selectedFontNumber = React.useMemo(
    () => FONT_OPTIONS.findIndex((font) => font.family === value) + 1,
    [value]
  )

  const selectedIndex = React.useMemo(
    () => filteredFonts.findIndex((font) => font.family === value),
    [filteredFonts, value]
  )

  const totalHeight = filteredFonts.length * ITEM_HEIGHT
  const visibleCount = Math.ceil(LIST_HEIGHT / ITEM_HEIGHT) + OVERSCAN * 2
  const startIndex = Math.max(0, Math.floor(scrollTop / ITEM_HEIGHT) - OVERSCAN)
  const endIndex = Math.min(filteredFonts.length, startIndex + visibleCount)
  const visibleFonts = filteredFonts.slice(startIndex, endIndex)

  const resetState = React.useCallback(() => {
    setSearchQuery("")
    setScrollTop(0)
    setManualActiveIndex(-1)
  }, [])

  const closePopover = React.useCallback(() => {
    setOpen(false)
    resetState()
  }, [resetState])

  const selectFont = React.useCallback(
    (fontFamily: string) => {
      onValueChange(fontFamily)
      closePopover()
    },
    [closePopover, onValueChange]
  )

  const activeIndex = React.useMemo(() => {
    if (!open || filteredFonts.length === 0) {
      return -1
    }

    if (manualActiveIndex >= 0 && manualActiveIndex < filteredFonts.length) {
      return manualActiveIndex
    }

    return normalizedQuery ? 0 : selectedIndex >= 0 ? selectedIndex : 0
  }, [
    filteredFonts.length,
    manualActiveIndex,
    normalizedQuery,
    open,
    selectedIndex,
  ])

  React.useEffect(() => {
    if (!open) {
      return
    }

    const list = listRef.current
    if (!list) {
      return
    }

    const targetIndex = normalizedQuery
      ? 0
      : selectedIndex >= 0
        ? selectedIndex
        : 0

    const maxScroll = Math.max(0, totalHeight - LIST_HEIGHT)
    const nextScroll = Math.min(
      Math.max(
        0,
        targetIndex * ITEM_HEIGHT - LIST_HEIGHT / 2 + ITEM_HEIGHT / 2
      ),
      maxScroll
    )

    list.scrollTop = nextScroll
    setScrollTop(nextScroll)
  }, [normalizedQuery, open, selectedIndex, totalHeight])

  React.useEffect(() => {
    if (!open || activeIndex < 0) {
      return
    }

    const list = listRef.current
    if (!list) {
      return
    }

    const itemTop = activeIndex * ITEM_HEIGHT
    const itemBottom = itemTop + ITEM_HEIGHT
    const viewportTop = list.scrollTop
    const viewportBottom = viewportTop + LIST_HEIGHT

    if (itemTop < viewportTop) {
      list.scrollTop = itemTop
      setScrollTop(itemTop)
      return
    }

    if (itemBottom > viewportBottom) {
      const nextScroll = itemBottom - LIST_HEIGHT
      list.scrollTop = nextScroll
      setScrollTop(nextScroll)
    }
  }, [activeIndex, open])

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (filteredFonts.length === 0) {
        if (event.key === "Escape") {
          closePopover()
        }
        return
      }

      if (event.key === "ArrowDown") {
        event.preventDefault()
        setManualActiveIndex((current) =>
          Math.min(current + 1, filteredFonts.length - 1)
        )
        return
      }

      if (event.key === "ArrowUp") {
        event.preventDefault()
        setManualActiveIndex((current) => Math.max(current - 1, 0))
        return
      }

      if (event.key === "Enter") {
        event.preventDefault()
        const font = filteredFonts[activeIndex]
        if (font) {
          selectFont(font.family)
        }
        return
      }

      if (event.key === "Escape") {
        closePopover()
      }
    },
    [activeIndex, closePopover, filteredFonts, selectFont]
  )

  return (
    <Popover
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen)
        if (!nextOpen) {
          resetState()
        }
      }}
    >
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-label="Select font family"
          className="bg-background hover:bg-background border-input w-full justify-between px-3 font-normal outline-offset-0 outline-none focus-visible:outline-[3px]"
        >
          <span className={cn("truncate", !value && "text-muted-foreground")}>
            {value ? `${selectedFontNumber}. ${value}` : "Select font family"}
          </span>
          <ChevronDownIcon
            size={16}
            className="text-muted-foreground/80 shrink-0"
            aria-hidden="true"
          />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="border-input !z-10 w-full min-w-[var(--radix-popper-anchor-width)] p-0"
        align="start"
      >
        <div className="border-b px-3 py-3">
          <div className="relative">
            <SearchIcon
              size={16}
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
            />
            <Input
              autoFocus
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value)
                setManualActiveIndex(-1)
              }}
              onKeyDown={handleKeyDown}
              placeholder={`Search from ${FONT_OPTIONS.length} fonts...`}
              aria-controls={listboxId}
              aria-activedescendant={
                activeIndex >= 0
                  ? `${listboxId}-option-${activeIndex}`
                  : undefined
              }
              className="pl-9"
            />
          </div>
          <p className="text-muted-foreground mt-2 text-xs">
            {filteredFonts.length === FONT_OPTIONS.length
              ? `${FONT_OPTIONS.length} fonts available`
              : `${filteredFonts.length} matching fonts`}
          </p>
        </div>

        {filteredFonts.length === 0 ? (
          <div className="text-muted-foreground px-3 py-6 text-center text-sm">
            No font found.
          </div>
        ) : (
          <div
            ref={listRef}
            id={listboxId}
            role="listbox"
            aria-label="Font families"
            className="max-h-80 overflow-y-auto"
            onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
          >
            <div
              className="relative"
              style={{ height: totalHeight || ITEM_HEIGHT }}
            >
              {visibleFonts.map((font, index) => {
                const itemIndex = startIndex + index
                const isActive = itemIndex === activeIndex
                const isSelected = value === font.family

                return (
                  <button
                    key={font.family}
                    id={`${listboxId}-option-${itemIndex}`}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => selectFont(font.family)}
                    onMouseEnter={() => setManualActiveIndex(itemIndex)}
                    className={cn(
                      "absolute inset-x-0 flex items-center gap-3 px-3 text-left text-sm transition-colors",
                      isSelected && "bg-accent text-accent-foreground",
                      !isSelected && isActive && "bg-accent/60"
                    )}
                    style={{
                      top: itemIndex * ITEM_HEIGHT,
                      height: ITEM_HEIGHT,
                    }}
                  >
                    <span className="truncate">
                      {itemIndex + 1}. {font.family}
                    </span>
                    {isSelected && (
                      <CheckIcon size={16} className="ml-auto shrink-0" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}
