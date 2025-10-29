"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CopyButton } from "@/components/copy-button"

interface CopyableFieldProps {
  id: string
  label: string
  value: string
  copyMessage: string
}

export function CopyableField({
  id,
  label,
  value,
  copyMessage,
}: CopyableFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
      </Label>
      <div className="relative">
        <Input id={id} readOnly value={value} className="pr-10 font-mono" />
        {value && (
          <div className="absolute top-1/2 right-2 -translate-y-1/2">
            <CopyButton content={value} copyMessage={copyMessage} />
          </div>
        )}
      </div>
    </div>
  )
}
