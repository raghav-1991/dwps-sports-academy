import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SITE } from '../../data/academy'

// Official school lockup. Lives in public/images, served from the site root.
const LOGO_SRC = '/images/dwps-logo.png'

// Crest fallback — rendered only if the logo asset is missing, so the header
// never shows a broken image.
function CrestMark({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M32 12 L48 18 V32 C48 42 41 49 32 53 C23 49 16 42 16 32 V18 Z" fill="none" stroke="#006335" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="32" cy="31" r="7" fill="none" stroke="#006335" strokeWidth="3" />
    </svg>
  )
}

/**
 * The logo artwork is dark green on white, so it sits on a white plate — that
 * keeps it legible on the dark hero/footer and blends invisibly into the
 * white scrolled navbar.
 */
// The lockup is very wide (2048×439 ≈ 4.7:1), so height drives a lot of
// width: 3.45rem tall renders ~258px wide, ~278px with the plate padding.
// The max-[359px] step is a guard — below that width the plate plus the
// hamburger exceed the viewport and the header would scroll sideways.
export default function Logo({ imgClass = 'h-[3.45rem] max-[359px]:h-11', className = '' }) {
  const [failed, setFailed] = useState(false)

  return (
    <Link
      to="/"
      aria-label={`${SITE.name} — home`}
      className={`inline-flex items-center rounded-xl bg-white px-2.5 py-2 ${className}`}
    >
      {failed ? (
        <span className="flex items-center gap-2">
          <CrestMark className="h-7 w-7" />
          <span className="leading-none">
            <span className="block font-display text-lg tracking-tightest text-pitch-800" style={{ fontWeight: 900 }}>DWPS</span>
            <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-pitch-500">Sports Academy</span>
          </span>
        </span>
      ) : (
        <img
          src={LOGO_SRC}
          alt={SITE.fullName}
          onError={() => setFailed(true)}
          className={`w-auto ${imgClass}`}
          width="2048"
          height="439"
          decoding="async"
        />
      )}
    </Link>
  )
}
