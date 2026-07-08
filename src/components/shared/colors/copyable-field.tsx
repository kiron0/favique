"use client"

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
    <div
      id={id}
      className="bg-muted/30 space-y-3 rounded-xl border p-4 shadow-sm transition-colors"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-muted-foreground text-xs font-medium tracking-[0.18em] uppercase">
            {label}
          </p>
          <p className="text-foreground text-sm">Ready for copy</p>
        </div>
        {value && (
          <div className="shrink-0">
            <CopyButton content={value} copyMessage={copyMessage} />
          </div>
        )}
      </div>
      <div className="bg-background rounded-lg border px-3 py-4">
        <code className="block break-all text-sm leading-6 font-mono">
          {value}
        </code>
      </div>
    </div>
  )
}
