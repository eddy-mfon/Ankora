import * as React from "react"
import { motion, HTMLMotionProps } from "motion/react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"

export interface ButtonProps extends HTMLMotionProps<"button"> {
  asChild?: boolean
  variant?: "default" | "outline" | "ghost" | "glass"
  size?: "default" | "sm" | "lg" | "icon"
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : motion.button

    const variants = {
      default: "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm shadow-emerald-600/20",
      outline: "border border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-gray-900 bg-white",
      ghost: "hover:bg-gray-100 text-gray-600 hover:text-gray-900",
      glass: "bg-white/50 border border-gray-200 hover:bg-white/80 text-gray-900 backdrop-blur-md",
    }

    const sizes = {
      default: "h-10 px-4 py-2",
      sm: "h-9 rounded-md px-3",
      lg: "h-12 rounded-xl px-8",
      icon: "h-10 w-10",
    }

    const motionProps = asChild ? {} : {
      whileHover: { scale: 1.02 },
      whileTap: { scale: 0.98 }
    }

    return (
      <Comp
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-xl text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          variants[variant],
          sizes[size],
          className
        )}
        {...motionProps}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"
