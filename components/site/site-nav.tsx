"use client"

import { useEffect, useState } from "react"

import { artist, navLinks } from "@/lib/site-data"
import { cn } from "@/lib/utils"

export function SiteNav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Lock body scroll while the overlay menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header
      className={cn(
        "edge-x fixed inset-x-0 top-0 z-50 flex items-center justify-between pt-[calc(1.25rem+env(safe-area-inset-top))] pb-5 transition-all duration-500",
        scrolled &&
          !open &&
          "bg-background/60 pt-[calc(0.875rem+env(safe-area-inset-top))] pb-3.5 backdrop-blur-2xl"
      )}
    >
      <a
        href="#top"
        className="font-display text-lg tracking-wide text-foreground"
        onClick={() => setOpen(false)}
      >
        {artist.name}
      </a>

      <nav
        aria-label="Primary"
        className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-12 md:flex"
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="label-caps text-sm text-muted-foreground transition-colors duration-300 hover:text-gold"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="label-caps text-foreground md:hidden"
      >
        {open ? "Close" : "Menu"}
      </button>

      {/* Full-screen overlay menu — massive serif links per the brief */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 -z-10 flex flex-col justify-end gap-10 bg-background px-6 pb-16 transition-opacity duration-500 ease-out-quart md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-2">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${i * 60 + 100}ms` : "0ms" }}
              className={cn(
                "font-display text-[clamp(3.25rem,15vw,5.5rem)] leading-[0.95] text-foreground transition-all duration-500 ease-out-quart hover:text-gold",
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <p className="label-caps text-muted-foreground">{artist.origin}</p>
      </div>
    </header>
  )
}
