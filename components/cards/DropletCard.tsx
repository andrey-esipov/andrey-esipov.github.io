'use client'

import Image from 'next/image'
import { ProjectTile } from './ProjectTile'
import { DepthLayer } from './project/DepthLayer'

/**
 * Droplet tile. Two app screenshots (dashboard in front, savings peeking behind
 * at a shallower depth) fan up out of a soft sage tile into a labelled band.
 * Links to /droplet.
 */
export function DropletCard() {
  return (
    <ProjectTile
      id="droplet"
      media={(depth) => (
        <>
          <div className="absolute -bottom-6 -right-8 h-48 w-48 rounded-full bg-sky/60 blur-3xl" />

          <DepthLayer depth={depth} depthPx={18} lift={9} className="absolute left-[7%] top-[10%] w-[54%]">
            <div className="rotate-[-7deg] transition-transform duration-700 ease-smooth group-hover:-translate-y-1 group-hover:rotate-[-5deg]">
              <Image
                src="/droplet-savings.jpg"
                alt=""
                width={680}
                height={1452}
                aria-hidden
                className="h-auto w-full rounded-[1.4rem] border border-white/30 shadow-[0_14px_28px_rgb(var(--shadow-rgb)/0.20)]"
              />
            </div>
          </DepthLayer>

          <DepthLayer depth={depth} depthPx={36} lift={22} className="absolute left-[38%] top-[4%] w-[60%]">
            <div className="rotate-[6deg] transition-transform duration-700 ease-smooth group-hover:-translate-y-1.5 group-hover:rotate-[3deg]">
              <div className="float-y">
                <Image
                  src="/droplet-dashboard.jpg"
                  alt="Droplet's weekly watering dashboard"
                  width={680}
                  height={1452}
                  priority
                  className="h-auto w-full rounded-[1.4rem] border border-white/40 shadow-[0_20px_34px_rgb(var(--shadow-rgb)/0.22)]"
                />
              </div>
            </div>
          </DepthLayer>
        </>
      )}
    />
  )
}
