import * as React from "react"

import { cn } from "@/lib/utils"

export function ToolShell({
  controls,
  preview,
  action,
  className,
}: {
  controls: React.ReactNode
  preview: React.ReactNode
  action?: React.ReactNode
  className?: string
}) {
  return (
    <section
      className={cn(
        "grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(300px,400px)] lg:items-start",
        className
      )}
    >
      <div className="min-w-0">{controls}</div>
      <aside
        aria-label="Live favicon preview"
        className="min-w-0 lg:sticky lg:top-24"
      >
        {preview}
        {action && (
          <div className="bg-background sticky bottom-0 z-20 mt-4 border-t py-3 pb-[calc(.75rem+env(safe-area-inset-bottom))] lg:static lg:border-0 lg:pb-0">
            {action}
          </div>
        )}
      </aside>
    </section>
  )
}
