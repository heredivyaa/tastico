import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
  {
    variants: {
      variant: {
        /* 🔥 TASTICO PRIMARY CTA */
        primary:
          "bg-primary text-primary-foreground shadow-lg " +
          "hover:bg-primaryDark hover:shadow-xl hover:-translate-y-0.5 " +
          "focus-visible:ring-white/40",

        /* Elegant outline (on maroon bg) */
        primaryOutline:
          "border border-white/50 text-white bg-white/10 backdrop-blur " +
          "hover:bg-white/20 hover:border-white " +
          "focus-visible:ring-white/40",

        /* Existing variants (safe) */
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90",

        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",

        outline:
          "border border-border bg-background hover:bg-accent hover:text-accent-foreground",

        ghost:
          "hover:bg-accent hover:text-accent-foreground",

        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/40",

        link:
          "text-primary underline-offset-4 hover:underline",
      },

      size: {
        sm: "h-9 px-4",
        default: "h-10 px-6",
        lg: "h-12 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
