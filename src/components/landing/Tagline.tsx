/** Brand tagline. Written in sentence case; CSS sets it in caps so screen readers read words, not letters. */
export const TAGLINE = 'Delivering beyond boundaries'

/**
 * Tagline text with the plane tucked against the last word, so if the line wraps
 * the plane wraps with it instead of floating off on its own.
 */
export function TaglineText({ iconSize = 14 }: { iconSize?: number }) {
  return (
    <span className="tagline-text">
      {TAGLINE}
      <PlaneIcon size={iconSize} />
    </span>
  )
}

/** Small outline plane, nose pointing right, drawn in currentColor to match the text beside it. */
export function PlaneIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      className="plane-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {/* Material "flight" outline, turned 90° so the nose points along the reading direction. */}
      <path
        transform="rotate(90 12 12)"
        d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2.5 1.5V22l4-1 4 1v-1.5L13 19v-5.5l8 2.5z"
      />
    </svg>
  )
}
