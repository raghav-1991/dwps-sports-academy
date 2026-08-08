/**
 * Custom, line-based sport icons drawn to match the academy's
 * disciplined visual language (no emoji, consistent 2px strokes).
 */
export default function SportIcon({ name, className = 'h-8 w-8', stroke = 'currentColor' }) {
  const common = {
    className,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke,
    strokeWidth: 2.2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    xmlns: 'http://www.w3.org/2000/svg',
  }

  switch (name) {
    case 'football':
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="15" />
          <path d="M24 15l7 5-2.7 8.3h-8.6L17 20z" />
          <path d="M24 9v6M9.5 20.5l5.5 3M38.5 20.5l-5.5 3M15 37l3-6M33 37l-3-6" />
        </svg>
      )
    case 'cricket':
      return (
        <svg {...common}>
          <rect x="27" y="8" width="8" height="24" rx="3" transform="rotate(35 31 20)" />
          <path d="M20 30l-8 8" />
          <circle cx="15" cy="21" r="4" />
        </svg>
      )
    case 'basketball':
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="15" />
          <path d="M9 24h30M24 9v30" />
          <path d="M13 13c5 4 5 18 0 22M35 13c-5 4-5 18 0 22" />
        </svg>
      )
    case 'fitness':
      return (
        <svg {...common}>
          <path d="M6 24h4M38 24h4M10 18v12M38 18v12M14 20v8M34 20v8M14 24h20" />
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="15" />
        </svg>
      )
  }
}
