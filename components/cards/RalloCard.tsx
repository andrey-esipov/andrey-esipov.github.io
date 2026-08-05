'use client'

import Image from 'next/image'
import { ProjectTile } from './ProjectTile'
import { DepthLayer } from './project/DepthLayer'

/**
 * Rallo tile. Two iOS screenshots (the Today hero in front, the weekly stats
 * peeking behind at a shallower depth) fan up out of a warm butter tile into a
 * labelled band. Links to /rallo.
 */
export function RalloCard() {
  return (
    <ProjectTile
      id="rallo"
      media={(depth) => (
        <>
          <div className="absolute -bottom-6 -left-8 h-48 w-48 rounded-full bg-accent/30 blur-3xl" />

          <DepthLayer depth={depth} depthPx={18} lift={9} className="absolute left-[1%] top-[9%] w-[55%]">
            <div className="rotate-[-7deg] transition-transform duration-700 ease-smooth group-hover:-translate-y-1 group-hover:rotate-[-5deg]">
              <Image
                src="/rallo-stats.jpg"
                alt=""
                width={680}
                height={1478}
                aria-hidden
                className="h-auto w-full rounded-[1.4rem] border border-white/40 shadow-[0_14px_28px_rgb(var(--shadow-rgb)/0.20)]"
              />
            </div>
          </DepthLayer>

          <DepthLayer depth={depth} depthPx={36} lift={22} className="absolute left-[39%] top-[6%] w-[60%]">
            <div className="rotate-[6deg] transition-transform duration-700 ease-smooth group-hover:-translate-y-1.5 group-hover:rotate-[3deg]">
              <div className="float-y">
                <Image
                  src="/rallo-today.jpg"
                  alt="Rallo reading a swing on court"
                  width={680}
                  height={1478}
                  priority
                  className="h-auto w-full rounded-[1.4rem] border border-white/50 shadow-[0_20px_34px_rgb(var(--shadow-rgb)/0.22)]"
                />
              </div>
            </div>
          </DepthLayer>
        </>
      )}
    />
  )
}
