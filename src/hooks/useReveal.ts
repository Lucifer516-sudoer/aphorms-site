import { useEffect } from 'react'

/**
 * Adds `.is-in` to every `[data-reveal]` element the first time it enters the
 * viewport, then stops watching it.
 *
 * Two things keep content from ever being trapped behind an animation that
 * did not run:
 *
 * - The hidden state in global.css only applies under `.has-js`, which
 *   main.tsx sets on <html>. No JS, no hiding.
 * - The same rules sit inside `@media (prefers-reduced-motion: no-preference)`,
 *   so reduced-motion users never see a hidden state at all.
 *
 * If IntersectionObserver is unavailable the observer is skipped and every
 * element is revealed immediately.
 */
export function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]')

    if (nodes.length === 0 || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-in'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        }
      },
      {
        // Fire once the section is about a sixth of the way up the viewport,
        // so the heading arrives as you reach it rather than after you have
        // already read past it.
        rootMargin: '0px 0px -15% 0px',
        threshold: 0,
      },
    )

    for (const node of nodes) observer.observe(node)

    return () => observer.disconnect()
  }, [])
}
