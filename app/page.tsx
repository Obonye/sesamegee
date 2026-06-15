import { Band } from "@/components/site/band"
import { Discography } from "@/components/site/discography"
import { Hero } from "@/components/site/hero"
import { LatestRelease } from "@/components/site/latest-release"
import { Marquee } from "@/components/site/marquee"
import { Services } from "@/components/site/services"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteNav } from "@/components/site/site-nav"
import { Story } from "@/components/site/story"
import { Tour } from "@/components/site/tour"

export default function Page() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Marquee />
        <LatestRelease />
        <Discography />
        <Tour />
        <Services />
        <Band />
        <Story />
      </main>
      <SiteFooter />
    </>
  )
}
