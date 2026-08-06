'use client'

import Image from 'next/image'
import { ProjectTile } from './ProjectTile'
import { DepthLayer } from './project/DepthLayer'

/**
 * OneDrive tile. Three product screenshots fan up out of the tile at three
 * different depths, so they read as a stack of objects in space, and fade into
 * a labelled band so the work reads at a glance. Links to /work.
 */
export function WorkCard() {
  return (
    <ProjectTile
      id="work"
      media={(depth) => (
        <>
          <div className="absolute -top-10 right-[-18%] h-52 w-52 rounded-full bg-blush/70 blur-3xl" />

          <DepthLayer depth={depth} depthPx={16} lift={8} className="absolute left-[14%] top-[3%] w-[70%]">
            <div className="rotate-[-3deg] transition-transform duration-700 ease-smooth group-hover:rotate-[-2deg]">
              <Image
                src="/od1.jpg"
                alt="OneDrive on a laptop"
                width={1600}
                height={900}
                priority
                className="h-auto w-full rounded-xl border border-white/40 shadow-[0_14px_28px_rgb(var(--shadow-rgb)/0.20)]"
              />
            </div>
          </DepthLayer>

          <DepthLayer depth={depth} depthPx={26} lift={15} className="absolute left-[8%] top-[24%] w-[76%]">
            <div className="rotate-[5deg] transition-transform duration-700 ease-smooth group-hover:rotate-[3deg]">
              <Image
                src="/od2.jpg"
                alt=""
                width={1600}
                height={900}
                aria-hidden
                className="h-auto w-full rounded-xl border border-white/30 shadow-[0_14px_28px_rgb(var(--shadow-rgb)/0.20)]"
              />
            </div>
          </DepthLayer>

          <DepthLayer depth={depth} depthPx={38} lift={22} className="absolute left-[16%] top-[45%] w-[66%]">
            <div className="rotate-[-2deg] transition-transform duration-700 ease-smooth group-hover:translate-y-1 group-hover:rotate-[-1deg]">
              <Image
                src="/od3.jpg"
                alt=""
                width={1600}
                height={900}
                aria-hidden
                className="h-auto w-full rounded-xl border border-white/30 shadow-[0_14px_28px_rgb(var(--shadow-rgb)/0.20)]"
              />
            </div>
          </DepthLayer>
        </>
      )}
    />
  )
}
