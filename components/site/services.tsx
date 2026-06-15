"use client"

import { useState } from "react"

import { CtaLink } from "@/components/site/cta-link"
import { Halo } from "@/components/site/halo"
import { Reveal } from "@/components/site/reveal"
import { company, services } from "@/lib/site-data"
import { cn } from "@/lib/utils"

export function Services() {
  // One pillar open at a time; the first leads.
  const [active, setActive] = useState(0)

  return (
    <section
      id="services"
      className="edge-x relative overflow-hidden border-t border-border py-[clamp(6rem,12vw,10rem)]"
    >
      <Halo className="animate-spin-slow pointer-events-none absolute bottom-[-22%] left-[-12%] w-[min(60vmin,560px)] text-plum opacity-40" />

      <div className="relative grid items-end gap-10 lg:grid-cols-12 lg:gap-6">
        <Reveal className="lg:col-span-7">
          <p className="label-caps text-gold-dim">Sesamegee Entertainment</p>
          <h2 className="font-display text-headline mt-6 text-foreground">
            Beyond the <em>stage</em>
          </h2>
        </Reveal>
        <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.1}>
          <p className="max-w-[38ch] leading-[1.8] text-foreground/80">
            Since {company.founded}, an events &amp; promotions house that
            carries an occasion from first idea to final bow.
          </p>
          <div className="mt-8">
            <CtaLink href="#contact">Enquire about your event</CtaLink>
          </div>
        </Reveal>
      </div>

      {/* Interactive index — each pillar expands to reveal its offerings */}
      <ul className="mt-16 border-t border-border lg:mt-24">
        {services.map((pillar, i) => {
          const open = active === i

          return (
            <li key={pillar.index} className="border-b border-border">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`service-panel-${pillar.index}`}
                onClick={() => setActive(open ? -1 : i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group flex w-full items-baseline gap-5 py-7 text-left sm:gap-10 sm:py-9"
              >
                <span
                  className={cn(
                    "label-caps shrink-0 transition-colors duration-300",
                    open ? "text-gold" : "text-gold-dim"
                  )}
                >
                  {pillar.index}
                </span>

                <span
                  className={cn(
                    "font-display flex-1 text-[clamp(2rem,5vw,3.75rem)] leading-[1.05] tracking-tight transition-colors duration-300",
                    open
                      ? "text-gold italic"
                      : "text-foreground/85 group-hover:text-foreground"
                  )}
                >
                  {pillar.title}
                </span>

                {/* Plus mark rotates into an x when the row opens */}
                <span
                  aria-hidden="true"
                  className="relative mt-3 size-4 shrink-0 self-center sm:size-5"
                >
                  <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-gold" />
                  <span
                    className={cn(
                      "absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-gold transition-transform duration-500 ease-out-quart",
                      open ? "rotate-90" : "rotate-0"
                    )}
                  />
                </span>
              </button>

              <div
                id={`service-panel-${pillar.index}`}
                className={cn(
                  "grid transition-[grid-template-rows] duration-500 ease-out-quart",
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                )}
              >
                <div className="overflow-hidden">
                  <div
                    className={cn(
                      "grid gap-x-10 gap-y-6 pb-10 transition-opacity duration-500 sm:grid-cols-[minmax(0,28ch)_1fr] sm:pl-[calc(2.5rem+3ch)]",
                      open ? "opacity-100 delay-150" : "opacity-0"
                    )}
                  >
                    <p className="leading-[1.8] text-foreground/80">
                      {pillar.blurb}
                    </p>
                    <ul className="grid gap-x-8 gap-y-2.5 text-foreground/80 sm:grid-cols-2">
                      {pillar.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 border-t border-border/60 pt-2.5 text-sm"
                        >
                          <span aria-hidden="true" className="text-gold">
                            ·
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
