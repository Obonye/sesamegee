import { Halo } from "@/components/site/halo"
import { Reveal } from "@/components/site/reveal"
import { band, vocalists } from "@/lib/site-data"

export function Band() {
  return (
    <section id="band" className="edge-x py-[clamp(6rem,12vw,10rem)]">
      <Reveal className="max-w-3xl">
        <p className="label-caps text-gold-dim">The ensemble</p>
        <h2 className="font-display text-headline mt-6 text-foreground">
          One choir, <em>one</em> band
        </h2>
        <p className="mt-6 max-w-[48ch] leading-[1.8] text-foreground/80">
          The live sound is carried by a tight rhythm section and a wall of
          voices — the same people in the room whether it&rsquo;s a church
          service or a sold-out hall.
        </p>
      </Reveal>

      {/* Sticky stack — each card pins and the next slides over it */}
      <div className="mt-16 lg:mt-24">
        {band.map((member, i) => (
          <article
            key={member.name}
            style={{ top: `calc(6rem + ${i * 1.75}rem)` }}
            className="sticky overflow-hidden rounded-xl border border-gold-dim/20 bg-surface/95 backdrop-blur-xl"
          >
            {/* concentric rings — the site's recurring halo motif, alternating gold/plum */}
            <Halo
              className={`animate-spin-slow pointer-events-none absolute top-1/2 right-[-6%] w-[min(48vmin,360px)] -translate-y-1/2 ${
                i % 2 === 1 ? "text-plum opacity-50" : "opacity-40"
              }`}
            />

            <div className="relative flex min-h-[clamp(16rem,40vh,24rem)] flex-col justify-between p-8 sm:p-14">
              <div className="flex items-center gap-5">
                <p className="label-caps text-gold">{member.role}</p>
                <span
                  aria-hidden="true"
                  className="h-px w-full max-w-24 bg-gold-dim/40"
                />
              </div>

              <h3 className="font-display text-[clamp(2.5rem,7vw,5rem)] leading-[0.95] tracking-tight text-foreground">
                {member.name}
              </h3>
            </div>
          </article>
        ))}

        {/* Closing card collects the voices */}
        <article
          style={{ top: `calc(6rem + ${band.length * 1.75}rem)` }}
          className="sticky overflow-hidden rounded-xl border border-gold-dim/20 bg-gold text-primary-foreground"
        >
          <Halo className="animate-spin-slow pointer-events-none absolute top-1/2 right-[-6%] w-[min(48vmin,360px)] -translate-y-1/2 text-primary-foreground opacity-20" />

          <div className="relative flex min-h-[clamp(16rem,40vh,24rem)] flex-col justify-between p-8 sm:p-14">
            <div className="flex items-center gap-5">
              <p className="label-caps text-primary-foreground/70">The voices</p>
              <span
                aria-hidden="true"
                className="h-px w-full max-w-24 bg-primary-foreground/30"
              />
            </div>

            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {vocalists.map((name) => (
                <li
                  key={name}
                  className="font-display text-[clamp(1.5rem,3.5vw,2.75rem)] leading-tight tracking-tight"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  )
}
