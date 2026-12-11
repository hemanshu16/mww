import type { IntroPhase } from '@/hooks/useIntroPhase'
import { TaglineText } from './Tagline'

/** Light intro curtain — phase and timing live in useIntroPhase. */
export function IntroCurtain({ phase }: { phase: IntroPhase }) {
  if (phase === 'done') return null

  return (
    <div className={phase === 'lift' ? 'intro lift' : 'intro'} aria-hidden="true">
      <div className="intro-panel">
        <div className="intro-content">
          {/* Monarch mark, redrawn from logo-mark.png as a stroke so it can draw on. */}
          <svg className="intro-mark" viewBox="-12 -34 320 388" width="72" height="87">
            <path
              className="stroke"
              // Starts mid-way down the left edge, not on a corner: a dashed stroke's
              // start/end meet as flat caps, which notched the top-left point.
              d="M15 160 L15 15 L148 160 L281 15 L281 305 L148 160 L15 305 Z"
              pathLength={1}
            />
            <path className="wing" d="M46 96 L46 224 L106 160 Z" />
            <path className="wing r" d="M250 96 L250 224 L190 160 Z" />
          </svg>
          <div className="intro-word">
            Monarch
            <small>Worldwide Express</small>
          </div>
          <div className="intro-tag">
            <TaglineText iconSize={12} />
          </div>
        </div>
      </div>
    </div>
  )
}
