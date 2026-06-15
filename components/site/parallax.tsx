"use client"

import { useRef, type ReactNode } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import { cn } from "@/lib/utils"

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface ParallaxProps {
  children: ReactNode
  className?: string
  /** Percent travelled across the element's scroll life, e.g. from={-8} to={8}. */
  from?: number
  to?: number
  axis?: "x" | "y"
}

/**
 * Scrubbed drift: the inner element travels between `from` and `to`
 * percent of its own size while the outer scrolls through the viewport.
 * No-ops under prefers-reduced-motion.
 */
export function Parallax({
  children,
  className,
  from = -8,
  to = 8,
  axis = "y",
}: ParallaxProps) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!outer.current || !inner.current) return
      const prop = axis === "y" ? "yPercent" : "xPercent"

      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          inner.current,
          { [prop]: from },
          {
            [prop]: to,
            ease: "none",
            scrollTrigger: {
              trigger: outer.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        )
      })
    },
    { scope: outer }
  )

  return (
    <div ref={outer} className={cn("overflow-hidden", className)}>
      <div ref={inner} className="size-full">
        {children}
      </div>
    </div>
  )
}
