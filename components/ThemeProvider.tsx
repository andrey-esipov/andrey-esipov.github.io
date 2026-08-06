'use client'

import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { PERSON } from '@/lib/content'

export type Theme = 'sunrise' | 'day' | 'sunset' | 'night'

type ThemeContextValue = {
  theme: Theme
  setTheme: (t: Theme) => void
  /** False once the visitor has pinned a phase themselves. */
  auto: boolean
  /** Drop the pin and hand the palette back to Nashville's clock. */
  followLocalTime: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)
const STORAGE_KEY = 'andrey-theme'
const VALID: ReadonlyArray<Theme> = ['sunrise', 'day', 'sunset', 'night']

function isTheme(s: unknown): s is Theme {
  return typeof s === 'string' && (VALID as readonly string[]).includes(s)
}

function applyTheme(theme: Theme) {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-theme', theme)
}

/**
 * The four themes are named after parts of a day, so with no stored preference
 * the site adopts whatever time it actually is where Andrey lives. Arriving at
 * 9pm Central lands you in `night` because it is night there, not because your
 * OS is dark. `useLocalTime` maps hours to phases with the same boundaries.
 */
function themeForNashville(): Theme {
  try {
    const hour = Number(
      new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        hour12: false,
        timeZone: PERSON.timezone,
      }).format(new Date()),
    )
    if (!Number.isFinite(hour)) return 'day'
    if (hour >= 5 && hour < 9) return 'sunrise'
    if (hour >= 9 && hour < 17) return 'day'
    if (hour >= 17 && hour < 21) return 'sunset'
    return 'night'
  } catch {
    return 'day'
  }
}

function readInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'day'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (isTheme(stored)) return stored
  return themeForNashville()
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('day')
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    const initial = readInitialTheme()
    setThemeState(initial)
    applyTheme(initial)
    setAuto(!isTheme(window.localStorage.getItem(STORAGE_KEY)))
  }, [])

  /**
   * Roll the palette forward as the day actually turns over in Nashville, so a
   * tab left open at dusk is not still claiming mid-day. Never overrides a
   * theme the visitor chose themselves.
   */
  useEffect(() => {
    if (!auto) return
    const id = window.setInterval(() => {
      const next = themeForNashville()
      setThemeState((prev) => {
        if (prev === next) return prev
        applyTheme(next)
        return next
      })
    }, 60_000)
    return () => window.clearInterval(id)
  }, [auto])

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t)
    applyTheme(t)
    setAuto(false)
    window.localStorage.setItem(STORAGE_KEY, t)
  }, [])

  const followLocalTime = useCallback(() => {
    window.localStorage.removeItem(STORAGE_KEY)
    const next = themeForNashville()
    setThemeState(next)
    applyTheme(next)
    setAuto(true)
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, auto, followLocalTime }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>')
  return ctx
}

/** Pre-hydration script — applies theme synchronously, no flash. */
export function ThemeBootstrapScript() {
  const code = `(()=>{try{var s=localStorage.getItem('andrey-theme');var v=['sunrise','day','sunset','night'];var t;if(v.indexOf(s)>=0){t=s}else{var h=+new Intl.DateTimeFormat('en-US',{hour:'numeric',hour12:false,timeZone:'${PERSON.timezone}'}).format(new Date());t=h>=5&&h<9?'sunrise':h>=9&&h<17?'day':h>=17&&h<21?'sunset':'night'}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','day');}})();`
  return <script dangerouslySetInnerHTML={{ __html: code }} />
}
