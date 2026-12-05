import { useEffect, useState } from 'react'

/**
 * Page-load intro: a navy curtain where the Monarch mark draws itself, then
 * the curtain lifts away to reveal the hero. The page renders underneath the
 * whole time, so nothing waits on it.
 *
 * - Plays on every page load / refresh.
 * - Skipped entirely for prefers-reduced-motion.
 * - aria-hidden: purely decorative, screen readers go straight to the page.
 *
 * Timing (keep in sync with the .intro* rules in landing.css):
 *   0–0.85s  mark draws, wings + wordmark fade in
 *   1.0s     curtain starts lifting  → phase "lift" (hero headline animates in)
 *   1.7s     curtain gone            → phase "done" (unmounted)
 */
export type IntroPhase = 'cover' | 'lift' | 'done'

const LIFT_AT_MS = 1000
const DONE_AT_MS = 1700

function shouldPlayIntro() {
  if (typeof window === 'undefined') return false
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useIntroPhase(): IntroPhase {
  const [phase, setPhase] = useState<IntroPhase>(() => (shouldPlayIntro() ? 'cover' : 'done'))

  useEffect(() => {
    if (phase !== 'cover') return
    const lift = setTimeout(() => setPhase('lift'), LIFT_AT_MS)
    const done = setTimeout(() => setPhase('done'), DONE_AT_MS)
    return () => {
      clearTimeout(lift)
      clearTimeout(done)
    }
    // Run once on mount; phase changes are driven by the timers above.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return phase
}
