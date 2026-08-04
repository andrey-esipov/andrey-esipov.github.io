'use client'

import { useState } from 'react'
import { V1Nav, type Filter } from './V1Nav'
import { V1Hero } from './V1Hero'
import { V1Bento } from './V1Bento'
import { V1Credentials } from './V1Credentials'
import { V1Footer } from './V1Footer'

/**
 * V1 "Bento+". The bento stays the centerpiece, but it now has an opening act
 * (hero band with live day-phase) and a closing act (credentials + real
 * footer). Filter state is lifted here so the nav pills and the grid stay in
 * sync.
 */
export default function V1Root() {
  const [filter, setFilter] = useState<Filter>('all')

  return (
    <div className="flex min-h-screen flex-col">
      <V1Nav filter={filter} onFilterChange={setFilter} />
      <main className="flex flex-1 flex-col">
        <V1Hero />
        <V1Bento filter={filter} />
        <V1Credentials />
      </main>
      <V1Footer />
    </div>
  )
}
