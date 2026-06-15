import Image from "next/image"

import type { Photo } from "@/lib/site-data"
import { cn } from "@/lib/utils"

interface DuotoneImageProps {
  photo: Photo
  sizes: string
  className?: string
  imageClassName?: string
  priority?: boolean
}

/**
 * Photography treatment that keeps every image on-palette:
 * grayscale base, gold multiplied over the highlights, shadows
 * falling into the page black. One look across the whole site.
 */
export function DuotoneImage({
  photo,
  sizes,
  className,
  imageClassName,
  priority,
}: DuotoneImageProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover grayscale", imageClassName)}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gold mix-blend-multiply"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-background/75 via-background/10 to-background/30"
      />
    </div>
  )
}
