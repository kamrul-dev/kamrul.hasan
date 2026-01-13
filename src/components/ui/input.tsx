import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-violet-500 selection:text-white h-10 w-full min-w-0 rounded-xl bg-white/80 backdrop-blur-sm px-4 py-2 text-base shadow-sm transition-all duration-300 outline-none border-0 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus:shadow-lg focus:shadow-violet-500/20 focus:bg-white focus:scale-[1.01]",
        "hover:shadow-md hover:bg-white",
        className
      )}
      {...props}
    />
  )
}

export { Input }
