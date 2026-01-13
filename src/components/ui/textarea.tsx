import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "placeholder:text-muted-foreground selection:bg-violet-500 selection:text-white flex field-sizing-content min-h-24 w-full rounded-xl bg-white/80 backdrop-blur-sm px-4 py-3 text-base shadow-sm transition-all duration-300 outline-none border-0 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm resize-none",
        "focus:shadow-lg focus:shadow-violet-500/20 focus:bg-white focus:scale-[1.01]",
        "hover:shadow-md hover:bg-white",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
