import { CtaLink } from "@/components/site/cta-link"
import { DuotoneImage } from "@/components/site/duotone-image"
import { Halo } from "@/components/site/halo"
import { Parallax } from "@/components/site/parallax"
import { Reveal } from "@/components/site/reveal"
import { tourDates, tourImage, type TourDate } from "@/lib/site-data"

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
})

function TourRow({ show }: { show: TourDate }) {
  const soldOut = show.status === "sold-out"

  return (
    <li className="border-b border-border">
      <div className="-mx-4 grid grid-cols-[5.5rem_1fr] items-center gap-x-6 gap-y-2 rounded-lg px-4 py-6 transition-colors duration-300 hover:bg-surface sm:grid-cols-[5.5rem_1fr_auto]">
        <time
          dateTime={show.date}
          className="label-caps text-gold-dim"
        >
          {dateFormat.format(new Date(show.date))}
        </time>

        <div>
          <h3 className="font-display text-title text-foreground">
            {show.city}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{show.venue}</p>
        </div>

        <div className="col-span-2 sm:col-span-1">
          {soldOut ? (
            <p className="label-caps inline-flex items-center gap-2 text-plum">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-plum" />
              Sold out
            </p>
          ) : (
            <CtaLink href="#contact" variant="outline" className="px-5 py-2.5">
              Tickets
            </CtaLink>
          )}
        </div>
      </div>
    </li>
  )
}

export function Tour() {
  return (
    <section
      id="tour"
      className="edge-x relative overflow-hidden py-[clamp(6rem,12vw,10rem)]"
    >
      <Halo className="animate-spin-slow pointer-events-none absolute top-[-8%] right-[-10%] w-[min(50vmin,460px)] opacity-30" />

      <div className="relative grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="label-caps text-gold-dim">On the road</p>
          <h2 className="font-display text-headline mt-6 text-foreground">
            The <em>Testimony</em> Tour
          </h2>
          <p className="mt-6 max-w-[40ch] leading-[1.8] text-foreground/80">
            Six cities, one choir, and a sound system that owes the
            congregation nothing. Doors open early — the pre-show prayer
            is part of the show.
          </p>
          <Parallax from={-7} to={7} className="mt-12 hidden rounded-lg lg:block">
            <DuotoneImage
              photo={tourImage}
              sizes="(min-width: 1024px) 30vw, 0vw"
              className="aspect-4/3 scale-110"
            />
          </Parallax>
        </Reveal>

        <Reveal as="ul" className="lg:col-span-7 lg:col-start-6" delay={0.15}>
          {tourDates.map((show) => (
            <TourRow key={`${show.date}-${show.city}`} show={show} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
