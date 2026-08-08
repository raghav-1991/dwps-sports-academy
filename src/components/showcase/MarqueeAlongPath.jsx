import { useId } from 'react'

/**
 * MarqueeAlongPath — sport glyphs ride along a curved SVG path
 * (21st.dev "Marquee Along SVG Path"). Uses SVG <animateMotion> so the
 * riders share the path's viewBox coordinate space and scale perfectly
 * responsively. The dashed guide line traces the same path.
 */
const PATH = 'M-40,150 C220,20 460,280 700,110 C900,-20 1050,240 1260,120'
const RIDERS = ['football', 'cricket', 'basketball', 'fitness', 'football', 'cricket', 'basketball', 'fitness']
const DUR = 20

// compact glyphs sized for a 44px chip
function Glyph({ name }) {
  const p = { fill: 'none', stroke: '#7ee01f', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }
  switch (name) {
    case 'football':
      return <g {...p}><circle cx="0" cy="0" r="9" /><path d="M0 -9v4M-9 -3l3 2M9 -3l-3 2M-5 8l2-4M5 8l-2-4" /></g>
    case 'cricket':
      return <g {...p}><rect x="2" y="-9" width="4" height="13" rx="2" transform="rotate(35 4 -2)" /><path d="M-3 4l-5 5" /><circle cx="-6" cy="-2" r="2.5" /></g>
    case 'basketball':
      return <g {...p}><circle cx="0" cy="0" r="9" /><path d="M-9 0h18M0 -9v18" /><path d="M-6 -6c3 2.5 3 9.5 0 12M6 -6c-3 2.5-3 9.5 0 12" /></g>
    case 'fitness':
      return <g {...p}><path d="M-10 0h3M7 0h3M-7 -4v8M7 -4v8M-4 -2.5v5M4 -2.5v5M-4 0h8" /></g>
    default:
      return <circle r="9" {...p} />
  }
}

export default function MarqueeAlongPath({ className = '' }) {
  const raw = useId()
  const id = raw.replace(/[:]/g, '')
  const count = RIDERS.length

  return (
    <svg viewBox="0 0 1220 300" className={`w-full ${className}`} fill="none" preserveAspectRatio="xMidYMid meet">
      <defs>
        <path id={`p-${id}`} d={PATH} />
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1220" y2="0">
          <stop offset="0%" stopColor="#7ee01f" stopOpacity="0" />
          <stop offset="50%" stopColor="#7ee01f" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#7ee01f" stopOpacity="0" />
        </linearGradient>
      </defs>

      <use href={`#p-${id}`} stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" strokeDasharray="2 9" />
      <use href={`#p-${id}`} stroke={`url(#g-${id})`} strokeWidth="2" opacity="0.6" />

      {RIDERS.map((sport, i) => (
        <g key={i}>
          <g>
            <rect x="-15" y="-15" width="30" height="30" rx="9" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.22)" />
            <Glyph name={sport} />
          </g>
          <animateMotion dur={`${DUR}s`} repeatCount="indefinite" rotate="0" begin={`${(-DUR / count) * i}s`}>
            <mpath href={`#p-${id}`} />
          </animateMotion>
        </g>
      ))}
    </svg>
  )
}
