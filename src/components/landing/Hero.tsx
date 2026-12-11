import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Reveal } from './Reveal'
import { TaglineText } from './Tagline'

// keep in sync with the .hero-tab.active .hero-tab-track i animation-duration in landing.css
const SLIDE_MS = 7000

const HERO_VIDEOS = [
  { id: 'air', num: '01', title: 'Air Freight', caption: 'Time-critical express' },
  { id: 'ocean', num: '02', title: 'Ocean Freight', caption: 'Bulk & containerised cargo' },
  { id: 'domestic', num: '03', title: 'Domestic Logistics', caption: 'Pickup to doorstep, India-wide' },
] as const

// How long the incoming clip takes to open through its blinds. Keep in sync with
// the heroBlinds animation duration in landing.css (plus a little slack).
const BLINDS_MS = 1250

// The giant sliding line along the bottom of the hero — only services we actually run.
const MARQUEE_ITEMS = ['Ocean Freight', 'Air Freight', 'Door to Door', 'Customs Clearance', 'Domestic Logistics']

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([])
  const [active, setActive] = useState(0)
  // The clip being switched away from. It stays fully visible underneath while the
  // new clip opens over it through horizontal blinds, then gets cleared.
  const [prev, setPrev] = useState<number | null>(null)
  const [playCount, setPlayCount] = useState(0)
  const [failed, setFailed] = useState<Record<string, boolean>>({})
  const [reducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  // WCAG 2.2.2: anything that moves for more than 5s needs a way to stop it.
  // One control pauses the slides, the video and the sliding service line together.
  const [paused, setPaused] = useState(false)
  const pausedRef = useRef(paused)
  const inViewRef = useRef(true)

  // Auto-advance the carousel; resets whenever `active` changes, so a manual click restarts the clock too.
  useEffect(() => {
    if (reducedMotion || paused) return
    const id = setTimeout(() => goTo((active + 1) % HERO_VIDEOS.length), SLIDE_MS)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, paused, reducedMotion])

  // Once the blinds have fully opened, drop the outgoing clip.
  useEffect(() => {
    if (prev === null) return
    const id = setTimeout(() => setPrev(null), BLINDS_MS)
    return () => clearTimeout(id)
  }, [prev, active])

  function goTo(index: number) {
    setPrev(active)
    setActive(index)
    setPlayCount((c) => c + 1)
  }

  // Clips play only while the hero is on screen and the user hasn't paused.
  useEffect(() => {
    pausedRef.current = paused
    syncVideos()
  }, [paused])

  function syncVideos() {
    const shouldPlay = inViewRef.current && !pausedRef.current
    for (const el of videoRefs.current) {
      if (!el) continue
      if (shouldPlay) el.play().catch(() => {})
      else el.pause()
    }
  }

  useEffect(() => {
    if (reducedMotion) return
    const section = sectionRef.current
    if (!section) return
    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting
        syncVideos()
      },
      { threshold: 0.05 },
    )
    io.observe(section)
    return () => io.disconnect()
  }, [reducedMotion])

  // Scroll-linked depth: writes how far the hero has scrolled away (0 → 1) to --hp.
  // CSS uses it to drift the video slower than the page and lift/fade the copy.
  useEffect(() => {
    if (reducedMotion) return
    const section = sectionRef.current
    if (!section) return
    let frame = 0
    const update = () => {
      frame = 0
      const h = section.offsetHeight || 1
      const p = Math.min(Math.max(window.scrollY / h, 0), 1)
      section.style.setProperty('--hp', p.toFixed(4))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [reducedMotion])

  function selectSlide(index: number) {
    if (index === active) return
    goTo(index)
  }

  function slideClass(i: number) {
    if (i === active) return prev !== null ? 'is-active is-entering' : 'is-active'
    if (i === prev) return 'is-prev'
    return undefined
  }

  function togglePaused() {
    // Resuming restarts the slide clock, so restart the progress bar with it.
    if (paused) setPlayCount((c) => c + 1)
    setPaused((p) => !p)
  }

  return (
    <section
      className={paused ? 'hero is-paused' : 'hero'}
      ref={sectionRef}
      style={{ '--hp': 0 } as CSSProperties}
    >
      <div className="hero-bg">
        {reducedMotion ? (
          <img src={`/videos/hero/${HERO_VIDEOS[active].id}-poster.jpg`} alt="" className="is-active" data-clip={HERO_VIDEOS[active].id} />
        ) : (
          HERO_VIDEOS.map((video, i) =>
            failed[video.id] ? (
              <img
                key={video.id}
                src={`/videos/hero/${video.id}-poster.jpg`}
                alt=""
                className={slideClass(i)}
                data-clip={video.id}
              />
            ) : (
              <video
                key={video.id}
                ref={(el) => {
                  videoRefs.current[i] = el
                }}
                className={slideClass(i)}
                data-clip={video.id}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster={`/videos/hero/${video.id}-poster.jpg`}
                aria-hidden="true"
                onError={() => setFailed((f) => ({ ...f, [video.id]: true }))}
              >
                <source src={`/videos/hero/${video.id}.webm`} type="video/webm" />
                <source src={`/videos/hero/${video.id}.mp4`} type="video/mp4" />
              </video>
            ),
          )
        )}
        <div className="hero-scrim" />
      </div>

      <div className="wrap hero-inner">
        <div className="hero-main">
          <div className="hero-copy">
            <p className="eyebrow hero-tagline">
              <TaglineText />
            </p>
            {/* Each line slides up from behind its own mask (see .hero-title in landing.css). */}
            <h1 className="hero-title">
              <span className="line">
                <span>Moving the world.</span>
              </span>
              <span className="line">
                <span>
                  <span className="em amber">One shipment</span> at a time.
                </span>
              </span>
            </h1>
            {/* Straight on the video, no card: an amber pill (echoes "One shipment") and a
                light glass pill like the header — both carry their own background, so
                they read over dark hulls and pale sky alike. */}
            <Reveal as="div" delay={2} className="hero-cta">
              <a href="#contact" className="btn btn-amber">
                Request a quote
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M4 10L10 4M5 4h5v5" />
                </svg>
              </a>
              <a href="#track" className="btn btn-glass">
                Track shipment
              </a>
            </Reveal>
          </div>
          {/* Now-showing caption (.hero-now): counter + label roll up from a mask on every change
              (remounted by key). Hidden from screen readers — the selected tab says it. */}
          {/* TEMP: right-hand card hidden to preview the hero without it. Delete this
              comment wrapper (this line and the closing one below) to bring it back.
          <Reveal as="div" delay={2} className="hero-aside">
            <div className="hero-now" aria-hidden="true">
              <span className="hero-now-count">
                <span className="hero-roll">
                  <span key={active}>{HERO_VIDEOS[active].num}</span>
                </span>
                <i />
                {String(HERO_VIDEOS.length).padStart(2, '0')}
              </span>
              <span className="hero-roll hero-now-label">
                <span key={active}>
                  {HERO_VIDEOS[active].title}
                  <em>{HERO_VIDEOS[active].caption}</em>
                </span>
              </span>
            </div>
            <p className="lead">
              Seamless ocean, air and domestic logistics — the personal touch of an independent
              courier with the reach of a global network.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-light">
                Request a quote
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M4 10L10 4M5 4h5v5" />
                </svg>
              </a>
              <a href="#track" className="hero-link">
                Track shipment
              </a>
            </div>
          </Reveal>
          */}
        </div>
      </div>

      <div className="hero-bottom">
      {/* Decorative: the same services are in the slide tabs below and in the Services section. */}
      <div className="hero-marquee" aria-hidden="true">
        <div className="hero-marquee-track">
          {[0, 1].map((copy) => (
            <span className="hero-marquee-set" key={copy}>
              {MARQUEE_ITEMS.map((item) => (
                <span key={item}>
                  {item}
                  <i className="hero-marquee-dot" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <Reveal as="div" delay={3} className="wrap hero-bar">
        <a href="#journey" className="hero-scroll">
          <span className="hero-scroll-ico" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 1.5v9M2 6.5l4 4 4-4" />
            </svg>
          </span>
          Scroll to explore
        </a>

        <div className="hero-carousel" role="tablist" aria-label="Featured logistics services">
          {HERO_VIDEOS.map((video, i) => (
            <button
              key={video.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show ${video.title}`}
              className={`hero-tab${i === active ? ' active' : i < active ? ' done' : ''}`}
              onClick={() => selectSlide(i)}
            >
              <span className="hero-tab-track">
                <i key={i === active ? playCount : undefined} />
              </span>
              <span className="num">{video.num}</span>
              <span className="name">{video.title}</span>
            </button>
          ))}
        </div>

        {!reducedMotion && (
          <button
            type="button"
            className="hero-pause"
            aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
            onClick={togglePaused}
          >
            {paused ? (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                <path d="M3 1.5v9l7.5-4.5z" />
              </svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                <rect x="2" y="1.5" width="2.8" height="9" rx=".6" />
                <rect x="7.2" y="1.5" width="2.8" height="9" rx=".6" />
              </svg>
            )}
          </button>
        )}
      </Reveal>
      </div>
    </section>
  )
}
