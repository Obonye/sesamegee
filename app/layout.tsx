import type { Metadata, Viewport } from "next"
import { Bodoni_Moda, Fragment_Mono, Raleway } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"

const display = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
})

const sans = Raleway({
  subsets: ["latin"],
  variable: "--font-sans",
})

const mono = Fragment_Mono({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Sesame Gee — Gospel Artist",
  description:
    "Official site of Sesame Gee. New album TESTIMONY out now. Music, tour dates, and the story behind the sound.",
}

// viewport-fit=cover lets the layout extend under the notch / dynamic island so
// env(safe-area-inset-*) returns real values (used by the fixed nav).
export const viewport: Viewport = {
  viewportFit: "cover",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "font-sans antialiased",
        display.variable,
        sans.variable,
        mono.variable
      )}
    >
      <body className="grain">{children}</body>
    </html>
  )
}
