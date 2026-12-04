/* Type declarations for the plain-JS parallax math module.
 * The `.js` file provides the runtime (importable by plain `node` for the
 * self-check); this file provides the types for TypeScript. */
export function parallaxOffset(
  scrollY: number,
  speed: number,
  clampPx: number
): number
