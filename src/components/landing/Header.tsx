import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#network', label: 'Network' },
  { href: '#documents', label: 'Documents' },
  { href: '#track', label: 'Track' },
  { href: '#contact', label: 'Contact' },
]

// Past this point the header tucks away while scrolling down and returns on scroll up.
const HIDE_AFTER_PX = 140
// Ignore tiny scroll jitters (trackpads, momentum) so the header doesn't flicker.
const DIRECTION_THRESHOLD_PX = 6

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  // Read inside the scroll handler without re-subscribing it on every toggle.
  const menuOpenRef = useRef(menuOpen)
  useEffect(() => {
    menuOpenRef.current = menuOpen
  }, [menuOpen])

  useEffect(() => {
    let lastY = window.scrollY
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      setScrolled(y > 30)
      const delta = y - lastY
      if (Math.abs(delta) < DIRECTION_THRESHOLD_PX) return
      setHidden(delta > 0 && y > HIDE_AFTER_PX && !menuOpenRef.current)
      lastY = y
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header className={cn(scrolled && 'scrolled', hidden && 'nav-hidden')}>
      <nav className="nav">
        <a href="#top" className="brand">
          <span className="mark">
            <img src="/logo-mark-white.png" alt="" className="mark-white" />
            <img src="/logo-mark.png" alt="" className="mark-color" />
          </span>
          <span>
            Monarch
            <br />
            <small>WORLDWIDE EXPRESS</small>
          </span>
        </a>
        <div id="site-menu" className={cn('nav-links', menuOpen && 'open')}>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className="nav-menu-cta" onClick={() => setMenuOpen(false)}>
            Request a quote
          </a>
        </div>
        <div className="nav-cta">
          <a href="#track" className="nav-text">
            Track shipment
          </a>
          <a href="#contact" className="btn btn-outline-pill">
            Request a quote
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M4 10L10 4M5 4h5v5" />
            </svg>
          </a>
          <button
            className="menu-toggle"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg width="18" height="14" viewBox="0 0 18 14" stroke="var(--text)" strokeWidth="2">
              <path d="M0 1h18M0 7h18M0 13h18" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  )
}
