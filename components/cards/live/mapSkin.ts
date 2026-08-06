import type { Theme } from '@/components/ThemeProvider'

/**
 * Per-phase colour treatment for the OSM basemap, keyed on the *active theme*
 * rather than the wall clock. Both map cards drive this off `useTheme().theme`
 * so the map is dark exactly when the site is dark: pin `day` at 10pm Central
 * and the map goes light with the palette, instead of staying dark because it
 * happens to be night in Nashville.
 *
 * The light phases warm the tiles gently (sepia + saturation) so roads stay
 * legible under the route line; `night` inverts to a dark basemap while
 * hue-rotate(180deg) keeps the accent-orange route and marker on-hue instead of
 * flipping them to cyan. Values are tuned so the ink→accent route and the
 * accent marker keep contrast in all four phases.
 */
const MAP_FILTER: Record<Theme, string> = {
  day: 'saturate(1.05) contrast(1.05)',
  sunrise: 'sepia(0.08) saturate(1.10) hue-rotate(-6deg) contrast(1.06)',
  sunset: 'sepia(0.10) saturate(1.15) hue-rotate(-8deg) brightness(0.97) contrast(1.08)',
  night: 'invert(0.92) hue-rotate(180deg) saturate(0.55) brightness(0.85) contrast(1.25)',
}

export function mapFilterFor(theme: Theme): string {
  return MAP_FILTER[theme]
}
