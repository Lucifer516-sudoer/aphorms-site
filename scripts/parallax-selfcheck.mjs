import { parallaxOffset } from '../src/lib/parallax.js'

let failures = 0
function assert(actual, expected, msg) {
  const ok = actual === expected
  if (!ok) failures++
  console.log(
    `${ok ? 'PASS' : 'FAIL'} — ${msg} (got ${actual}, expected ${expected})`
  )
}

// Zero scroll → no movement.
assert(parallaxOffset(0, 0.15, 40), 0, 'zero scroll returns 0')

// Mid scroll: 200 * 0.15 = 30, within clamp 40.
assert(parallaxOffset(200, 0.15, 40), 30, 'mid scroll within clamp')

// Clamped at upper bound: 400 * 0.15 = 60 → clamped to 40.
assert(parallaxOffset(400, 0.15, 40), 40, 'clamps at upper bound')

// Clamped at lower bound (negative scroll) → 0, not negative.
assert(parallaxOffset(-100, 0.15, 40), 0, 'negative scroll returns 0')

// Speed 0 → no movement regardless of scroll.
assert(parallaxOffset(500, 0, 40), 0, 'speed zero returns 0')

// Fractional speed: 100 * 0.25 = 25, within clamp 50.
assert(parallaxOffset(100, 0.25, 50), 25, 'fractional speed within clamp')

// Exact clamp boundary: 200 * 0.5 = 100 = clamp 100.
assert(parallaxOffset(200, 0.5, 100), 100, 'exact clamp boundary')

if (failures > 0) {
  console.log(`\n${failures} assert(s) failed`)
  process.exit(1)
} else {
  console.log('\nAll parallax self-checks passed')
}
