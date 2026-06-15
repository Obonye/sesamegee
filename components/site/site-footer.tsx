import { NewsletterForm } from "@/components/site/newsletter-form"
import { Parallax } from "@/components/site/parallax"
import { Reveal } from "@/components/site/reveal"
import { artist, contact, navLinks, socials } from "@/lib/site-data"

export function SiteFooter() {
  return (
    <footer id="contact" className="overflow-hidden border-t border-border">
      <div className="edge-x py-[clamp(5rem,10vw,8rem)]">
        <div className="grid gap-x-8 gap-y-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="label-caps text-gold-dim">The mailing list</p>
            <h2 className="font-display text-headline mt-6 text-foreground">
              Join the <em>congregation</em>
            </h2>
            <p className="mt-6 max-w-[48ch] leading-[1.8] text-foreground/80">
              First word on releases, tour pre-sales, and the occasional
              late-night demo. One email a month, never more.
            </p>
            <div className="mt-10">
              <NewsletterForm />
            </div>
          </Reveal>

          <Reveal
            className="flex flex-col gap-12 lg:col-span-3 lg:col-start-7"
            delay={0.15}
          >
            <div>
              <p className="label-caps text-gold-dim">Explore</p>
              <nav aria-label="Footer" className="mt-6 flex flex-col gap-3.5">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="label-caps w-fit text-muted-foreground transition-colors duration-300 hover:text-gold"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div>
              <p className="label-caps text-gold-dim">Follow</p>
              <nav aria-label="Social" className="mt-6 flex flex-col gap-3.5">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="label-caps w-fit text-muted-foreground transition-colors duration-300 hover:text-gold"
                  >
                    {social.label}
                  </a>
                ))}
              </nav>
            </div>
          </Reveal>

          <Reveal
            className="flex flex-col gap-12 lg:col-span-3 lg:col-start-10"
            delay={0.2}
          >
            <div>
              <p className="label-caps text-gold-dim">Booking & enquiries</p>
              <a
                href={`mailto:${contact.bookingEmail}`}
                className="mt-6 inline-block break-all text-foreground underline decoration-gold-dim underline-offset-[6px] transition-colors duration-300 hover:text-gold"
              >
                {contact.bookingEmail}
              </a>
              <div className="mt-6 flex flex-col gap-2.5">
                {contact.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="w-fit text-sm text-muted-foreground transition-colors duration-300 hover:text-gold"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="label-caps text-gold-dim">Find us</p>
              <address className="mt-6 text-sm leading-[1.8] text-muted-foreground not-italic">
                {contact.address}
                <br />
                {contact.postal}
              </address>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Wordmark bleeds off the bottom edge and drifts sideways on scroll */}
      <Parallax axis="x" from={3} to={-3} className="overflow-visible">
        <p
          aria-hidden="true"
          className="font-display edge-x mb-[-0.16em] text-[clamp(4rem,14.5vw,15rem)] leading-none whitespace-nowrap text-gold uppercase select-none"
        >
          Sesame&ensp;<span className="text-foreground/90 italic">Gee</span>
        </p>
      </Parallax>

      {/* Black on gold: the closing strip inverts */}
      <div className="edge-x flex flex-wrap items-center justify-between gap-4 bg-gold py-6">
        <p className="label-caps text-primary-foreground">
          © 2026 {artist.name} · {artist.origin}
        </p>
        <p className="label-caps text-primary-foreground">
          Soli Deo Gloria <span className="text-plum">✦</span>
        </p>
      </div>
    </footer>
  )
}
