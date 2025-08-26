import * as React from "react"
import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import type { LoadingSpinnerProps } from "../../types/loadingSpinner"

const LOADING_SPINNER_SIZES = {
  sm: "h-4 w-4",
  md: "h-6 w-6", 
  lg: "h-8 w-8",
} as const

const LoadingSpinner = React.forwardRef<SVGSVGElement, LoadingSpinnerProps>(
  ({ className, size = "md", ...props }, ref) => {
    return (
      <Loader2
        ref={ref}
        className={cn("animate-spin", LOADING_SPINNER_SIZES[size], className)}
        {...props}
      />
    )
  }
)
LoadingSpinner.displayName = "LoadingSpinner"

export { LoadingSpinner }