"use client"

import { useRef, type ElementType, type ReactNode } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import { cn } from "@/lib/utils"

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface RevealProps {
  children: ReactNode
  /** Semantic element to render — keeps document structure honest. */
  as?: ElementType
  className?: string
  /** Seconds held back after the trigger fires; use to stagger siblings. */
  delay?: number
  /** Pixels travelled during the rise. */
  y?: number
}

/**
 * Scroll-triggered rise-and-fade. Fires once when the element enters
 * the lower viewport. Respects prefers-reduced-motion (CSS keeps the
 * element visible; the matchMedia below simply never animates it).
 */
export function Reveal({
  children,
  as: Tag = "div",
  className,
  delay = 0,
  y = 48,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const Comp = Tag as ElementType

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return

      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.2,
            delay,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }
        )
      })
    },
    { scope: ref }
  )

  return (
    <Comp ref={ref} className={cn("gsap-reveal", className)}>
      {children}
    </Comp>
  )
}
