type Stat = {
  value: string
  label: string
}

type StatStripProps = {
  items: ReadonlyArray<Stat>
  className?: string
}

/**
 * A quiet row of defensible figures. Used to make scale legible at a glance
 * without inventing new claims.
 */
export function StatStrip({ items, className = '' }: StatStripProps) {
  return (
    <dl
      className={`grid grid-cols-2 gap-px overflow-hidden rounded-card border border-hairline bg-hairline shadow-card sm:grid-cols-4 ${className}`}
    >
      {items.map((item) => (
        <div key={item.label} className="flex flex-col gap-1 bg-surface p-5 md:p-6">
          <dt className="order-2 text-[13px] leading-snug text-ink-soft">{item.label}</dt>
          <dd className="order-1 font-serif text-[26px] leading-none tracking-tight-display text-ink md:text-[30px]">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
