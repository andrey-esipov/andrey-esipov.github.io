'use client'

import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import { useCommandPalette } from '@/components/command/CommandPaletteProvider'

/**
 * v2-local command trigger. Same look as the shared one, but with a 44px touch
 * target on phones/tablets (it collapses back to a compact pill on desktop,
 * where the pointer is precise and the masthead height budget is tight).
 */
export function CommandButton() {
  const { open } = useCommandPalette()
  const [shortcut, setShortcut] = useState('⌘K')

  useEffect(() => {
    const platform = navigator.platform || navigator.userAgent
    if (!/Mac|iPhone|iPad/.test(platform)) setShortcut('Ctrl K')
  }, [])

  return (
    <button
      type="button"
      aria-label="Open command palette"
      onClick={open}
      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-hairline bg-surface/85 px-4 text-[13px] font-medium text-ink shadow-pill backdrop-blur-md transition-colors duration-200 hover:bg-surface lg:min-h-0 lg:px-3 lg:py-2"
    >
      <Search className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden="true" />
      <kbd className="rounded border border-hairline bg-surface-2 px-1.5 py-0.5 text-[10px] font-medium leading-none text-ink-soft">
        {shortcut}
      </kbd>
    </button>
  )
}
