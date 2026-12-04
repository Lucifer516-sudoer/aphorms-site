/* Pure parallax math.
 *
 * Returns the clamped translateY offset for a decorative layer given the
 * current scroll position, the layer's speed (fraction of scroll distance,
 * 0 = fixed, 1 = moves with scroll) and a clamp in px so the layer never
 * drifts outside its container.
 *
 * Negative scroll is clamped to 0 — a layer never moves above its start.
 */
export function parallaxOffset(scrollY, speed, clampPx) {
  if (speed === 0) return 0
  const offset = scrollY * speed
  /* Floor at 0: a layer never moves above its start (negative scroll), and
   * is clamped at clampPx so it never drifts outside its container. */
  return Math.max(0, Math.min(clampPx, offset))
}
