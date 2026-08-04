'use client'

import { useEffect } from 'react'

/**
 * Optional, opt-in hover-tick sound across bento tiles. Synthesized with the
 * Web Audio API (no audio file), a single very quiet lowpassed sine pulse.
 *
 * Silent by default. It plays nothing — and attaches no hover listeners and
 * creates no AudioContext — unless the user has explicitly opted in by setting
 * `localStorage['andrey-tile-sounds'] = 'on'` (or dispatching a
 * `tilesounds:toggle` event with `{ detail: { enabled: true } }`). Even once
 * enabled, the AudioContext is only created after a real user gesture, so this
 * never autoplays audio. Turning it off tears the context down again.
 */
const STORAGE_KEY = 'andrey-tile-sounds'
const TOGGLE_EVENT = 'tilesounds:toggle'

export function TileSounds() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    // Respect reduced-motion and touch-primary devices regardless of opt-in.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(pointer: coarse)').matches) return

    type AnyAC = typeof AudioContext | undefined
    const Ctor: AnyAC =
      window.AudioContext || (window as unknown as { webkitAudioContext?: AnyAC }).webkitAudioContext
    if (!Ctor) return

    let ctx: AudioContext | null = null
    let unlocked = false
    let active = false
    let lastEl: Element | null = null
    let lastPlayedAt = 0

    function unlock() {
      if (unlocked) return
      try {
        ctx = new Ctor!()
        // Some browsers leave the context "suspended" until resumed.
        ctx.resume?.().catch(() => {})
        unlocked = true
      } catch {
        // ignore
      }
    }

    function playTick() {
      if (!ctx) return
      const now = performance.now()
      if (now - lastPlayedAt < 140) return
      lastPlayedAt = now

      // Near-subliminal hover tick — a single very quiet sine pulse, lowpassed
      // to take any edge off. Present but never demanding attention.
      const t = ctx.currentTime
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.value = 1800
      lp.connect(ctx.destination)

      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = 1000
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(0.012, t + 0.005)
      g.gain.exponentialRampToValueAtTime(0.0004, t + 0.05)
      osc.connect(g)
      g.connect(lp)
      osc.start(t)
      osc.stop(t + 0.06)
    }

    function onMouseOver(e: MouseEvent) {
      const target = e.target as Element | null
      if (!target?.closest) return
      const card = target.closest('[data-category]')
      if (card && card !== lastEl) {
        lastEl = card
        if (unlocked) playTick()
      }
    }

    function onLeaveBody() {
      lastEl = null
    }

    function activate() {
      if (active) return
      active = true
      // Audio only ever starts after a genuine user gesture — no autoplay.
      document.addEventListener('click', unlock, { once: true, passive: true })
      document.addEventListener('keydown', unlock, { once: true })
      document.addEventListener('touchstart', unlock, { once: true, passive: true })
      document.addEventListener('mouseover', onMouseOver, { passive: true })
      document.body?.addEventListener('mouseleave', onLeaveBody)
    }

    function deactivate() {
      if (!active) return
      active = false
      lastEl = null
      document.removeEventListener('click', unlock)
      document.removeEventListener('keydown', unlock)
      document.removeEventListener('touchstart', unlock)
      document.removeEventListener('mouseover', onMouseOver)
      document.body?.removeEventListener('mouseleave', onLeaveBody)
      ctx?.close().catch(() => {})
      ctx = null
      unlocked = false
    }

    function isOptedIn(): boolean {
      try {
        return window.localStorage.getItem(STORAGE_KEY) === 'on'
      } catch {
        return false
      }
    }

    function sync() {
      if (isOptedIn()) activate()
      else deactivate()
    }

    // Live toggles from other surfaces (command palette, a settings control).
    function onToggle(e: Event) {
      const enabled = (e as CustomEvent<{ enabled?: boolean }>).detail?.enabled
      if (enabled === undefined) return sync()
      if (enabled) activate()
      else deactivate()
    }
    function onStorage(e: StorageEvent) {
      if (e.key === STORAGE_KEY) sync()
    }

    window.addEventListener(TOGGLE_EVENT, onToggle as EventListener)
    window.addEventListener('storage', onStorage)

    // Default state: silent. Only turns on if the user has already opted in.
    sync()

    return () => {
      window.removeEventListener(TOGGLE_EVENT, onToggle as EventListener)
      window.removeEventListener('storage', onStorage)
      deactivate()
    }
  }, [])

  return null
}
