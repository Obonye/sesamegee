import Image from "next/image"

import type { CoverVariant, Release } from "@/lib/site-data"
import { cn } from "@/lib/utils"

interface CoverArtProps {
  release: Release
  className?: string
  /** The largest rendering gets better source resolution. */
  sizes?: string
  priority?: boolean
}

/**
 * Album artwork: duotoned photograph beneath hairline gold geometry.
 * Each release keeps its own composition so the catalogue reads as
 * one art-directed series rather than four stock photos.
 */
export function CoverArt({
  release,
  className,
  sizes = "(min-width: 768px) 33vw, 100vw",
  priority,
}: CoverArtProps) {
  return (
    <div
      className={cn(
        "relative aspect-square overflow-hidden rounded-lg border border-border bg-surface",
        className
      )}
    >
      <Image
        src={release.image.src}
        alt={release.image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover grayscale transition-transform duration-700 ease-out-quart group-hover:scale-[1.05]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gold mix-blend-multiply" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-background/85 via-background/20 to-background/40"
      />

      <svg
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 size-full text-gold"
      >
        <Composition variant={release.variant} />
      </svg>

      <div className="absolute inset-0 flex flex-col justify-between p-[7%]">
        <span className="label-caps text-foreground/70">
          Sesame Gee · {release.kind}
        </span>
        <div>
          <span className="font-display text-[clamp(1.5rem,4.5cqw,2.5rem)] leading-none text-foreground italic">
            {release.title}
          </span>
          <span className="label-caps mt-2 block text-gold">
            {release.year}
          </span>
        </div>
      </div>
    </div>
  )
}

function Composition({ variant }: { variant: CoverVariant }) {
  switch (variant) {
    case "halo":
      return (
        <>
          <circle cx="200" cy="170" r="130" stroke="currentColor" strokeWidth="0.75" opacity="0.7" />
          <circle cx="200" cy="170" r="104" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
          <circle cx="214" cy="156" r="62" stroke="currentColor" strokeWidth="0.5" opacity="0.55" />
          <line x1="0" y1="318" x2="400" y2="318" stroke="currentColor" strokeWidth="0.5" opacity="0.35" />
        </>
      )
    case "rays":
      return (
        <>
          {Array.from({ length: 13 }, (_, i) => {
            const angle = (Math.PI / 12) * i + Math.PI
            return (
              <line
                key={i}
                x1="200"
                y1="330"
                x2={200 + Math.cos(angle) * 340}
                y2={330 + Math.sin(angle) * 340}
                stroke="currentColor"
                strokeWidth="0.5"
                opacity={i % 3 === 0 ? 0.6 : 0.3}
              />
            )
          })}
          <circle cx="200" cy="330" r="34" stroke="currentColor" strokeWidth="0.75" opacity="0.7" />
        </>
      )
    case "arc":
      return (
        <>
          <path d="M -40 300 A 240 240 0 0 1 440 300" stroke="currentColor" strokeWidth="0.75" opacity="0.65" />
          <path d="M 10 300 A 190 190 0 0 1 390 300" stroke="currentColor" strokeWidth="0.5" opacity="0.35" />
          <path d="M 60 300 A 140 140 0 0 1 340 300" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
          <line x1="0" y1="300" x2="400" y2="300" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
        </>
      )
    case "veil":
      return (
        <>
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d={`M ${40 + i * 40} -10 C ${20 + i * 40} 140, ${60 + i * 40} 260, ${40 + i * 40} 410`}
              stroke="currentColor"
              strokeWidth="0.5"
              opacity={0.25 + (i % 3) * 0.15}
            />
          ))}
          <circle cx="200" cy="200" r="90" stroke="currentColor" strokeWidth="0.75" opacity="0.5" />
        </>
      )
  }
}
