import { CoverArt } from "@/components/site/cover-art"
import { Reveal } from "@/components/site/reveal"
import { discography } from "@/lib/site-data"
import { cn } from "@/lib/utils"

export function Discography() {
  return (
    <section className="edge-x py-[clamp(6rem,12vw,10rem)]">
      <Reveal className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border pb-8">
        <h2 className="font-display text-headline text-foreground">
          Discography
        </h2>
        <p className="label-caps text-muted-foreground">
          {String(discography.length + 1).padStart(2, "0")} records · 2020 — 2026
        </p>
      </Reveal>

      <div className="mt-16 grid gap-x-6 gap-y-16 md:grid-cols-3">
        {discography.map((release, i) => (
          <Reveal
            key={release.title}
            delay={i * 0.08}
            // The middle column sits lower — editorial offset, not a flat grid.
            className={cn("group", i === 1 && "md:mt-20")}
          >
            <a href="#music" className="block">
              <CoverArt release={release} />
              <p className="label-caps mt-5 text-muted-foreground">
                {release.year} · {release.kind}
              </p>
              <h3 className="font-display text-title mt-2 text-foreground transition-colors duration-300 group-hover:text-gold">
                {release.title}
              </h3>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
