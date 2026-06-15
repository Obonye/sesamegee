import { cn } from "@/lib/utils"

interface HaloProps {
  className?: string
}

/**
 * The site's primary motif: concentric hairline rings in gold.
 * Purely decorative — hidden from assistive tech.
 */
export function Halo({ className }: HaloProps) {
  return (
    <svg
      viewBox="0 0 600 600"
      fill="none"
      aria-hidden="true"
      className={cn("text-gold", className)}
    >
      <circle cx="300" cy="300" r="298" stroke="currentColor" strokeWidth="0.75" opacity="0.5" />
      <circle cx="300" cy="300" r="244" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
      <circle cx="312" cy="288" r="180" stroke="currentColor" strokeWidth="0.5" opacity="0.45" />
      <circle cx="300" cy="300" r="120" stroke="currentColor" strokeWidth="0.75" opacity="0.25" />
    </svg>
  )
}
