import { CoverArt } from "@/components/site/cover-art"
import { CtaLink } from "@/components/site/cta-link"
import { Halo } from "@/components/site/halo"
import { Reveal } from "@/components/site/reveal"
import { latestRelease } from "@/lib/site-data"

export function LatestRelease() {
  return (
    <section
      id="music"
      className="edge-x relative overflow-hidden py-[clamp(6rem,12vw,10rem)]"
    >
      <Halo className="animate-spin-slow pointer-events-none absolute top-[6%] right-[-14%] w-[min(54vmin,500px)] opacity-30" />

      <div className="grid gap-16 lg:grid-cols-12 lg:gap-6">
        <Reveal className="group lg:col-span-6" y={64}>
          <CoverArt
            release={latestRelease}
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </Reveal>

        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal>
            <p className="label-caps text-gold-dim">
              Latest {latestRelease.kind} — {latestRelease.year}
            </p>
            <h2 className="font-display text-headline mt-6 text-foreground italic">
              {latestRelease.title}
            </h2>
            <p className="mt-6 max-w-[55ch] leading-[1.8] text-foreground/80">
              Twelve months in the making, recorded between Gaborone and
              Johannesburg with a live choir of twenty-two voices.
              An account of what was prayed for, and what answered back.
            </p>
          </Reveal>

          <Reveal as="ol" className="mt-12" delay={0.1}>
            {latestRelease.tracks?.map((track, i) => (
              <li key={track} className="group/track border-b border-border">
                <span className="flex items-baseline gap-6 py-4 transition-transform duration-300 ease-out-quart group-hover/track:translate-x-2">
                  <span className="label-caps text-gold-dim">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-foreground/90 transition-colors duration-300 group-hover/track:text-gold">
                    {track}
                  </span>
                </span>
              </li>
            ))}
          </Reveal>

          <Reveal className="mt-12 flex flex-wrap items-center gap-6" delay={0.2}>
            <CtaLink href="https://open.spotify.com" target="_blank" rel="noreferrer">
              Listen Now
            </CtaLink>
            <CtaLink
              href="https://music.apple.com"
              target="_blank"
              rel="noreferrer"
              variant="ghost"
            >
              Apple Music
            </CtaLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
