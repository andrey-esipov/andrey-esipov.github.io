/** Ordered chapters for the long-form narrative. Drives wayfinding + anchors. */
export type Chapter = {
  id: string
  /** Short label for the rail. */
  label: string
  /** Two-digit index shown as a folio. */
  folio: string
}

export const CHAPTERS: ReadonlyArray<Chapter> = [
  { id: 'top', label: 'Now', folio: '01' },
  { id: 'intro', label: 'Who', folio: '02' },
  { id: 'work', label: 'Work', folio: '03' },
  { id: 'projects', label: 'Built', folio: '04' },
  { id: 'credentials', label: 'School', folio: '05' },
  { id: 'life', label: 'Off hours', folio: '06' },
  { id: 'contact', label: 'Contact', folio: '07' },
] as const
