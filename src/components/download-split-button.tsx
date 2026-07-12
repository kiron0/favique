"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export interface DownloadOption {
  value: string
  label: string
}

interface DownloadSplitButtonProps {
  children: React.ReactNode
  options: readonly DownloadOption[]
  selected: readonly string[]
  onSelectedChange: (selected: string[]) => void
  onClick?: () => void
  disabled?: boolean
  loading?: boolean
  type?: "button" | "submit"
  className?: string
}

export function DownloadSplitButton({
  children,
  options,
  selected,
  onSelectedChange,
  onClick,
  disabled,
  loading,
  type = "button",
  className,
}: DownloadSplitButtonProps) {
  const toggle = (value: string, checked: boolean) => {
    const next = checked
      ? [...selected, value]
      : selected.filter((item) => item !== value)
    onSelectedChange(next)
  }

  return (
    <div className={cn("flex", className)}>
      <Button
        type={type}
        disabled={disabled || loading || selected.length === 0}
        onClick={onClick}
        className="min-w-0 flex-1 rounded-r-none"
      >
        {children}
      </Button>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            type="button"
            disabled={loading}
            aria-label="Customize downloaded files"
            className="rounded-l-none border-l border-l-white/25 px-2.5"
          >
            <ChevronDownIcon className="size-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-72 space-y-3">
          <div>
            <p className="font-medium">Choose files</p>
            <p className="text-muted-foreground text-xs">
              Selected files will be added to ZIP.
            </p>
          </div>
          <div className="space-y-2">
            {options.map((option) => (
              <label
                key={option.value}
                className="hover:bg-accent flex cursor-pointer items-center gap-2 rounded-md p-2 text-sm"
              >
                <Checkbox
                  checked={selected.includes(option.value)}
                  onCheckedChange={(checked) =>
                    toggle(option.value, checked === true)
                  }
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
          {selected.length === 0 && (
            <p className="text-destructive text-xs">
              Select at least one file.
            </p>
          )}
        </PopoverContent>
      </Popover>
    </div>
  )
}
