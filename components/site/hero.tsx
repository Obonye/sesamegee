"use client"

import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import Image from "next/image"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import { CtaLink } from "@/components/site/cta-link"
import { Halo } from "@/components/site/halo"
import { artist, heroImage } from "@/lib/site-data"

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "expo.out", duration: 1.4 },
        })

        // The photograph settles first — a slow Ken Burns landing…
        tl.fromTo(
          "[data-hero-bg]",
          { autoAlpha: 0, scale: 1.18 },
          { autoAlpha: 1, scale: 1, duration: 2.6, ease: "power2.out" },
          0
        )
          // …then the wordmark rises out of its masks…
          .fromTo(
            "[data-hero-line]",
            { yPercent: 112, autoAlpha: 1 },
            { yPercent: 0, stagger: 0.14 },
            0.4
          )
          .fromTo(
            "[data-hero-halo]",
            { autoAlpha: 0, scale: 0.88 },
            { autoAlpha: 1, scale: 1, duration: 2.2 },
            0.55
          )
          // …and the supporting cast fades in last.
          .fromTo(
            "[data-hero-fade]",
            { autoAlpha: 0, y: 28 },
            { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.1 },
            1.1
          )

        // Scrubbed depth: photo and halo drift at different rates.
        gsap.to("[data-hero-bg]", {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        })
        gsap.to("[data-hero-halo]", {
          yPercent: 26,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        })
      })
    },
    { scope: ref }
  )

  return (
    <section
      ref={ref}
      id="top"
      className="edge-x relative flex min-h-svh flex-col justify-between overflow-hidden pt-32 pb-10"
    >
      {/* Full-bleed photograph, duotoned into the palette */}
      <div data-hero-bg className="gsap-reveal absolute inset-0 -z-10">
        <Image
          src={heroImage.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_22%] grayscale"
        />
        <div className="absolute inset-0 bg-gold mix-blend-multiply" />
        <div className="absolute inset-0 bg-background/45" />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/25 to-background/60" />
      </div>

      <div
        data-hero-halo
        className="gsap-reveal pointer-events-none absolute top-[6%] right-[-12%] w-[min(74vmin,660px)] md:right-[2%]"
      >
        <Halo className="animate-spin-slow size-full" />
      </div>

      <div
        data-hero-fade
        className="gsap-reveal flex items-baseline justify-between gap-6"
      >
        <p className="label-caps text-foreground/70">Est. {artist.origin}</p>
        <p className="label-caps hidden text-gold sm:block">Psalm 40 : 3</p>
      </div>

      <div className="relative">
        <h1 className="font-display text-display text-gold uppercase">
          <span className="block overflow-hidden">
            <span data-hero-line className="gsap-reveal block">
              Sesame
            </span>
          </span>
          <span className="block overflow-hidden text-right">
            <span data-hero-line className="gsap-reveal block italic">
              Gee
            </span>
          </span>
        </h1>

        <p
          data-hero-fade
          className="gsap-reveal label-caps mt-8 max-w-xs text-foreground/80 md:absolute md:right-0 md:bottom-[calc(100%+1.5rem)] md:mt-0 md:text-right"
        >
          {artist.tagline}
          <span className="mt-2 block text-gold">
            He put a new song in my heart
          </span>
        </p>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-8">
        <div data-hero-fade className="gsap-reveal flex flex-wrap gap-4">
          <CtaLink href="#music">Listen to Testimony</CtaLink>
          <CtaLink href="#tour" variant="outline">
            Tour Dates
          </CtaLink>
        </div>

        <p
          data-hero-fade
          className="gsap-reveal label-caps hidden items-center gap-3 text-foreground/70 sm:flex"
        >
          Scroll
          <span className="block h-px w-16 bg-gold" aria-hidden="true" />
        </p>
      </div>
    </section>
  )
}
