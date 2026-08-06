'use client'

import { useEffect, useState } from 'react'

/**
 * True only after the first client render has committed.
 *
 * Reduced-motion branches must not change the markup on the very first paint,
 * because the static HTML is exported with motion assumed on. Gate the calm
 * branch behind this flag so the server and first client render always match,
 * then let the simplification kick in after mount. This keeps a
 * `prefers-reduced-motion` visitor from tripping a hydration mismatch.
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted
}
