import { DuotoneImage } from "@/components/site/duotone-image"
import { Halo } from "@/components/site/halo"
import { Parallax } from "@/components/site/parallax"
import { Reveal } from "@/components/site/reveal"
import { accolades, company, founder, storyImages } from "@/lib/site-data"

export function Story() {
  return (
    <section
      id="story"
      className="edge-x relative overflow-hidden py-[clamp(6rem,12vw,10rem)]"
    >
      <Halo className="animate-spin-slow pointer-events-none absolute bottom-[-30%] left-[-18%] w-[min(60vmin,520px)] text-plum opacity-50" />
      {/* Plum haze — tonal depth opposite the gold halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-8%] right-[-12%] size-[min(70vmin,640px)] rounded-full bg-plum-deep opacity-25 blur-[130px]"
      />

      <div className="grid items-center gap-20 lg:grid-cols-12 lg:gap-6">
        {/* Overlapping collage — the secondary image breaks the first one's frame */}
        <Reveal className="relative lg:col-span-5" y={64}>
          <Parallax from={-6} to={6} className="w-4/5 rounded-lg">
            <DuotoneImage
              photo={storyImages.primary}
              sizes="(min-width: 1024px) 33vw, 80vw"
              className="aspect-4/5 scale-110"
            />
          </Parallax>
          <Parallax
            from={8}
            to={-8}
            className="absolute -bottom-12 right-0 w-1/2 rounded-lg border border-gold-dim/30"
          >
            <DuotoneImage
              photo={storyImages.secondary}
              sizes="(min-width: 1024px) 20vw, 50vw"
              className="aspect-square scale-110"
            />
          </Parallax>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal as="figure">
            <blockquote className="font-display text-headline text-foreground italic">
              “I don&rsquo;t sing to be seen. I&nbsp;sing because heaven
              listened&nbsp;first.”
            </blockquote>
            <figcaption className="label-caps mt-8 text-muted-foreground">
              {founder.honorific} {founder.name} — {founder.roles.join(" & ")}
            </figcaption>
          </Reveal>

          <Reveal className="mt-14" delay={0.15}>
            <p className="label-caps text-gold">The story</p>
            <div className="mt-6 max-w-[55ch] space-y-6 leading-[1.8] text-foreground/80">
              <p>
                A young Motswana voice out of Gaborone,{" "}
                {founder.honorific} {founder.name} first turned heads as a
                top-18 finalist on <em className="text-foreground">My Star</em>{" "}
                in 2013, then took home Best Female Gospel Newcomer in 2019.
              </p>
              <p>
                She has shared the stage with gospel heavyweights — South
                African icon Omega and Nigeria&rsquo;s Jimmy&nbsp;D — and in{" "}
                {company.founded} founded{" "}
                <em className="font-display text-foreground">
                  {company.name}
                </em>{" "}
                to build that same standard into events across Botswana.
              </p>
            </div>

            <ul className="mt-10 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {accolades.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-t border-border pt-3 text-sm text-foreground/80"
                >
                  <span aria-hidden="true" className="text-plum">
                    ✦
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
