'use client'

/**
 * Small "this is live" indicator: a solid accent dot with a soft ping ring.
 *
 * The ping uses the shared `pulse-soft` keyframe, which the global
 * prefers-reduced-motion rule freezes, so the dot goes quietly static rather
 * than looping. Purely decorative, so it is hidden from assistive tech.
 */
export function LiveDot({ className = '' }: { className?: string }) {
  return (
    <span
      className={`relative inline-flex h-2 w-2 shrink-0 items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <span className="absolute inline-flex h-2 w-2 rounded-full bg-accent/40 pulse-soft" />
      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
    </span>
  )
}
