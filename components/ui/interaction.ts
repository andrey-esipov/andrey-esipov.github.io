/**
 * Interaction physics for the bento — defined once, applied everywhere.
 *
 * A bento reads as a tray of physical objects, so every tile has to respond to
 * the pointer as one family. There are two attention archetypes, and the rule
 * for which a tile gets is simple: does clicking it take you somewhere?
 *
 *   • LINK — the whole tile navigates (it is an <a>). It lifts a full step and
 *     casts the tall `lifted` shadow, so the object visibly rises to meet the
 *     cursor and invites a click.
 *
 *   • INSTRUMENT — the tile responds to touch but does not navigate (a map, the
 *     theme horizon, a counter, a static credential list). It should feel awake
 *     and physical without lying about being a link: a smaller lift, a shadow
 *     that only firms up, and a hairline that warms to the accent. Rising a hair
 *     and warming its edge reads as "alive," not "click me and you'll leave."
 *
 * The resting state (`TILE_REST`) is identical for both, so the family shares one
 * surface, one border, one shadow, and one transition curve. Only the attention
 * state diverges. `prefers-reduced-motion` is honoured globally in globals.css
 * (transition-duration is zeroed), and the translate is additionally neutralised
 * here via `motion-reduce` so a reduced-motion visitor gets the shadow/border
 * cue with no positional jump.
 */

/** Shared resting chrome + the transition every tile animates on. */
export const TILE_REST =
  'shadow-card transition-[transform,box-shadow,background-color,border-color] duration-[240ms] ease-smooth'

/** Navigating tiles: lift a full step and cast the tall shadow to invite a click. */
export const TILE_LINK =
  'hover:-translate-y-1 hover:shadow-lifted focus-visible:-translate-y-1 focus-visible:shadow-lifted motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0'

/**
 * Non-navigating tiles: acknowledge the pointer without impersonating a link.
 * A subtle rise, a firmer (not taller) shadow, and a hairline that warms toward
 * the accent so the object reads as awake and touchable.
 */
export const TILE_INSTRUMENT =
  'hover:-translate-y-0.5 hover:shadow-card-hover hover:border-accent-ink/30 focus-visible:-translate-y-0.5 focus-visible:shadow-card-hover focus-visible:border-accent-ink/30 motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0'

/**
 * The one focus ring, in three offset contexts. Same width, same colour, same
 * offset distance everywhere — only the colour the 2px gap is drawn against
 * changes to match the surface the ring actually sits on, which is what keeps it
 * visible in all four palettes.
 *
 * The ring is drawn in `accent-ink`, not raw `accent`. Measured against every
 * surface it can sit on, raw `accent` orange only clears 3:1 on the dark `night`
 * palette (it drops to ~1.6–2.4:1 on the three light palettes, an invisible
 * focus indicator). `accent-ink` is the same hue tuned to carry contrast, clears
 * 3:1 on every surface in all four palettes (min 3.35:1), and is defined to equal
 * `accent` on `night`, so the dark palette's ring is visually unchanged.
 */

/** Focusable elements sitting on the page background (tiles, top-nav controls). */
export const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink focus-visible:ring-offset-2 focus-visible:ring-offset-bg'

/** Controls sitting on a card/chip surface (map buttons, in-card links, pills). */
export const FOCUS_RING_SURFACE =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface'

/**
 * Edge-to-edge controls inside a clipped (`overflow-hidden`) container, where an
 * outset ring would be cropped by the clip. Same ring, drawn inside the element.
 */
export const FOCUS_RING_INSET =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-ink'
