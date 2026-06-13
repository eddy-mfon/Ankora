import * as React from "react"
import { cn } from "@/lib/utils"
import { motion, HTMLMotionProps } from "motion/react"

export const Card = React.forwardRef<
  HTMLDivElement,
  HTMLMotionProps<"div"> & { noPadding?: boolean }
>(({ className, noPadding, ...props }, ref) => (
  <motion.div
    ref={ref}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className={cn(
      "rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden",
      !noPadding && "p-6",
      className
    )}
    {...props}
  />
))
Card.displayName = "Card"
