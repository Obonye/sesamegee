import type { AnchorHTMLAttributes } from "react"

import { cn } from "@/lib/utils"

type Variant = "primary" | "outline" | "ghost"

const variants: Record<Variant, string> = {
  // Solid gold with near-black ink — flips to white on hover.
  primary:
    "rounded-lg bg-primary px-7 py-3.5 text-primary-foreground transition-colors duration-300 hover:bg-foreground",
  outline:
    "rounded-lg border border-gold-dim/50 px-7 py-3.5 text-gold transition-colors duration-300 hover:border-gold hover:bg-gold/10",
  // Underline grows in from the left on hover.
  ghost:
    "relative py-2 text-foreground after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-40 after:bg-gold after:transition-transform after:duration-300 after:ease-out-quart hover:after:scale-x-100",
}

interface CtaLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
}

export function CtaLink({
  variant = "primary",
  className,
  children,
  ...props
}: CtaLinkProps) {
  return (
    <a
      className={cn(
        "label-caps inline-flex items-center gap-3 whitespace-nowrap",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </a>
  )
}
