import Image from 'next/image'
import type { ReactNode } from 'react'

type DeviceFrameProps = {
  src: string
  alt: string
  /** Intrinsic pixel width of the source screenshot. */
  width: number
  /** Intrinsic pixel height of the source screenshot. */
  height: number
  sizes: string
  priority?: boolean
  className?: string
  /**
   * Layers positioned over the screen itself (scan lines, reticles). The screen
   * is the positioning context, so children can use `absolute inset-0`.
   */
  overlay?: ReactNode
}

/**
 * A soft, theme-aware phone plate for the portrait app screenshots (Rallo,
 * Droplet). It reads as a considered device mount rather than a literal black
 * iPhone, so it sits well on all four themes. The screenshots already carry
 * their own status bar, so the plate stays quiet: a crisp bezel, an inner ring
 * to separate screen from frame, and a grounded shadow.
 */
export function DeviceFrame({
  src,
  alt,
  width,
  height,
  sizes,
  priority = false,
  className = '',
  overlay,
}: DeviceFrameProps) {
  return (
    <div
      className={`rounded-[2.7rem] border border-hairline bg-gradient-to-b from-surface to-surface-2 p-2 shadow-floating ${className}`}
    >
      <div className="relative overflow-hidden rounded-[2.25rem] border border-hairline/70 bg-surface">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          className="block h-auto w-full"
        />
        {overlay}
      </div>
    </div>
  )
}
