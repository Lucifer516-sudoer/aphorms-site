import { useEffect } from 'react'
import { parallaxOffset } from '../lib/parallax.js'

/**
 * Scroll-linked parallax for decorative layers.
 *
 * Every `[data-parallax-layer]` element declares `data-speed` (fraction of
 * scroll distance; 0 = fixed, 1 = moves with scroll) and optionally
 * `data-clamp` (px, default 60). The hook writes a clamped `translateY`
 * via the independent CSS `translate` property, which composes with any
 * `transform` already on the element (e.g. the hero glow's scroll-exit)
 * instead of clobbering it.
 *
 * Parallax is skipped entirely under `prefers-reduced-motion: reduce` and
 * on touch devices (`hover: none`), so nothing moves except what the
 * visitor scrolls.
 */
export function useParallax() {
  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(hover: none)').matches
    ) {
      return
    }

    const layers = Array.from(
      document.querySelectorAll<HTMLElement>('[data-parallax-layer]')
    )

    let frame = 0

    const update = () => {
      frame = 0
      const scrollY = window.scrollY
      for (const layer of layers) {
        const speed = parseFloat(layer.dataset.speed ?? '0')
        const clampPx = parseFloat(layer.dataset.clamp ?? '60')
        if (speed === 0) continue
        const offset = parallaxOffset(scrollY, speed, clampPx)
        layer.style.translate = `0 ${offset}px`
      }
    }

    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame !== 0) cancelAnimationFrame(frame)
      for (const layer of layers) {
        layer.style.translate = ''
      }
    }
  }, [])
}
