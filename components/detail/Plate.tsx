import Image from 'next/image'

type PlateProps = {
  src: string
  alt: string
  /** Aspect ratio expressed as a Tailwind class, e.g. `aspect-[16/9]`. */
  aspect?: string
  sizes: string
  priority?: boolean
  /** Larger, grounded shadow for the lead image. */
  lead?: boolean
  objectPosition?: string
  className?: string
}

/**
 * Landscape product render staged on a floating plate. Used for the OneDrive
 * marketing shots, which are already 3D-composed and want scale contrast (one
 * large lead, several small supporters) rather than device chrome.
 */
export function Plate({
  src,
  alt,
  aspect = 'aspect-[16/9]',
  sizes,
  priority = false,
  lead = false,
  objectPosition = 'center',
  className = '',
}: PlateProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-card border border-hairline bg-surface-2 ${
        lead ? 'shadow-lifted' : 'shadow-card'
      } ${aspect} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={{ objectPosition }}
      />
    </div>
  )
}
