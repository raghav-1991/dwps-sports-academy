/**
 * ImageTile — real photography inside the "pitch" visual system.
 *
 * Pass `src` for a photo. The on-brand gradient stays behind it, so it
 * shows through while the image loads and remains the fallback if the
 * file is missing — the composition never collapses to a grey box.
 * Without `src` the tile renders the designed placeholder as before.
 */
import { useState } from 'react'
import SportIcon from './SportIcon'

export default function ImageTile({
  label,
  src,
  alt,
  hue = 152,
  icon,
  className = '',
  aspect = 'aspect-[4/3]',
  index = 0,
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false)
  const showPhoto = src && !failed

  // Alternate two on-brand green tones for rhythm across a grid.
  const dark = `hsl(${hue} 92% ${index % 2 ? 16 : 12}%)`
  const mid = `hsl(${hue} 70% ${index % 2 ? 26 : 22}%)`

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl ${aspect} ${className}`}
      style={{ background: `linear-gradient(140deg, ${dark}, ${mid})` }}
      role={showPhoto ? undefined : 'img'}
      aria-label={showPhoto ? undefined : label}
    >
      {showPhoto ? (
        <img
          src={src}
          alt={alt || label}
          loading={loading}
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <>
          {/* field lines */}
          <div className="absolute inset-0 opacity-[0.14]">
            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white" />
            <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white" />
            <div className="absolute inset-x-6 bottom-6 h-16 rounded-t-md border border-white border-b-0" />
          </div>
          {/* glow */}
          <div
            className="absolute -right-10 -top-10 h-40 w-40 rounded-full blur-2xl"
            style={{ background: 'radial-gradient(circle, rgba(126,224,31,0.35), transparent 70%)' }}
          />
        </>
      )}

      {/* Dark foot so the label stays readable over any photograph. */}
      {label && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-pitch-900/85 via-pitch-900/35 to-transparent" />
      )}

      {icon && (
        <div className="absolute right-4 top-4 text-white/80 drop-shadow">
          <SportIcon name={icon} className="h-7 w-7" />
        </div>
      )}

      {label && (
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/90">{label}</span>
        </div>
      )}

      {/* subtle grain */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(#fff 0.5px, transparent 0.5px)', backgroundSize: '4px 4px' }} />
    </div>
  )
}
