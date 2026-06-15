export type CoverVariant = "halo" | "rays" | "arc" | "veil"

export interface Photo {
  src: string
  alt: string
}

export interface Release {
  title: string
  year: string
  kind: "Album" | "EP" | "Live"
  variant: CoverVariant
  image: Photo
  tracks?: string[]
}

export interface TourDate {
  date: string
  city: string
  venue: string
  status: "on-sale" | "sold-out"
}

const unsplash = (id: string, w: number) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`

export const artist = {
  name: "Sesame Gee",
  tagline: "Gospel · Soul · Worship",
  origin: "Gaborone, Botswana",
} as const

// The person behind both the music and the company.
export const founder = {
  honorific: "Mrs",
  name: "Sesame Baingapi Gabosekwe",
  roles: ["Managing Director", "Lead Vocalist"],
} as const

export const company = {
  name: "Sesamegee Entertainment",
  founded: "2019",
  mission:
    "To grow the entertainment industry in Botswana to international level in quality, organising and creativity.",
} as const

export const accolades: string[] = [
  "Top 18 finalist — My Star, 2013",
  "Best Female Gospel Newcomer, 2019",
  "Finalist — Best Female Gospel, 2019",
  "Finalist — Best New Album, 2019",
]

export const heroImage: Photo = {
  src: unsplash("photo-1524368535928-5b5e00ddc76b", 2000),
  alt: "",
}

export const latestRelease: Release = {
  title: "Testimony",
  year: "2026",
  kind: "Album",
  variant: "halo",
  image: {
    src: unsplash("photo-1516280440614-37939bbacd81", 1400),
    alt: "Testimony album artwork — a stage microphone emerging from darkness",
  },
  tracks: [
    "Open Heaven",
    "Testimony",
    "Rivers in the Desert",
    "Pula e Nele (Interlude)",
    "Carried Me",
    "Selah for the City",
    "First Light Reprise",
  ],
}

export const discography: Release[] = [
  {
    title: "Selah",
    year: "2024",
    kind: "Album",
    variant: "rays",
    image: {
      src: unsplash("photo-1520523839897-bd0b52f945a0", 1200),
      alt: "Selah album artwork — piano keys in low light",
    },
  },
  {
    title: "Rivers in the Desert",
    year: "2022",
    kind: "EP",
    variant: "arc",
    image: {
      src: unsplash("photo-1438232992991-995b7058bbb3", 1200),
      alt: "Rivers in the Desert EP artwork — a hand lifted in worship",
    },
  },
  {
    title: "First Light",
    year: "2020",
    kind: "Live",
    variant: "veil",
    image: {
      src: unsplash("photo-1459749411175-04bf5292ceea", 1200),
      alt: "First Light live album artwork — an arena washed in golden light",
    },
  },
]

export const storyImages: { primary: Photo; secondary: Photo } = {
  primary: {
    src: unsplash("photo-1504052434569-70ad5836ab65", 1400),
    alt: "Hands turning the pages of a worn Bible",
  },
  secondary: {
    src: unsplash("photo-1511671782779-c97d3d27a1d4", 1000),
    alt: "A vintage stage microphone in warm light",
  },
}

export const tourImage: Photo = {
  src: unsplash("photo-1429962714451-bb934ecdc4ec", 1400),
  alt: "A concert crowd with hands raised toward the stage",
}

export const tourDates: TourDate[] = [
  {
    date: "2026-07-18",
    city: "Gaborone",
    venue: "Botswanacraft Amphitheatre",
    status: "on-sale",
  },
  {
    date: "2026-07-25",
    city: "Johannesburg",
    venue: "The Lyric Theatre",
    status: "on-sale",
  },
  {
    date: "2026-08-01",
    city: "Cape Town",
    venue: "Grand Arena, GrandWest",
    status: "sold-out",
  },
  {
    date: "2026-08-15",
    city: "Nairobi",
    venue: "Uhuru Gardens Pavilion",
    status: "on-sale",
  },
  {
    date: "2026-08-29",
    city: "Lagos",
    venue: "Eko Convention Centre",
    status: "on-sale",
  },
  {
    date: "2026-09-12",
    city: "London",
    venue: "Union Chapel",
    status: "on-sale",
  },
]

// The events & promotions business — the three real service pillars.
export interface ServicePillar {
  index: string
  title: string
  blurb: string
  items: string[]
}

export const services: ServicePillar[] = [
  {
    index: "01",
    title: "Entertainment Events",
    blurb:
      "Live music, lights, and a room that remembers it. From an intimate gig to a full-scale concert.",
    items: [
      "Concerts & gigs",
      "Fashion shows",
      "Variety shows & competitions",
      "Celebrity / artist management",
      "Theme parties",
      "College events",
    ],
  },
  {
    index: "02",
    title: "Corporate Events",
    blurb:
      "Conferences and launches run from conceptualisation to a clean, on-time close — every detail accounted for.",
    items: [
      "Conferences & seminars",
      "Workshops",
      "Media & press meets",
      "Fairs, trade shows & exhibitions",
      "Dealer–distributor meets",
      "Company trips",
    ],
  },
  {
    index: "03",
    title: "Social Events",
    blurb:
      "The days that matter most, planned with care — from the guest list to the last dance.",
    items: [
      "Wedding planning",
      "Birthday & private parties",
      "Catering",
      "Sports events",
      "Anniversary celebrations",
    ],
  },
]

export interface BandMember {
  name: string
  role: string
}

export const band: BandMember[] = [
  { name: "Kagiso Nfazo", role: "Keys" },
  { name: "Thabang Phiri", role: "Drums" },
  { name: "Joseph Sefawe", role: "Bass" },
]

export const vocalists: string[] = [
  "Nono",
  "Tsaone",
  "Sipho",
  "Sharon",
  "Michelle Letsholo",
  "Ntebo",
  "Phenyo",
]

export const contact = {
  phones: ["+267 75 559 062", "+267 72 697 219", "+267 74 747 464"],
  bookingEmail: "marketing@sesamegee.co.bw",
  emails: [
    "admin@sesamegee.co.bw",
    "sales@sesamegee.co.bw",
    "marketing@sesamegee.co.bw",
  ],
  address: "Plot 14209, Mogoditshane, Gaborone, Botswana",
  postal: "P.O. Box 41459, Gaborone",
} as const

export const navLinks = [
  { label: "Music", href: "#music" },
  { label: "Tour", href: "#tour" },
  { label: "Services", href: "#services" },
  { label: "Story", href: "#story" },
  { label: "Contact", href: "#contact" },
] as const

export const socials = [
  { label: "YouTube", href: "https://youtube.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "Spotify", href: "https://open.spotify.com" },
  { label: "Apple Music", href: "https://music.apple.com" },
] as const
