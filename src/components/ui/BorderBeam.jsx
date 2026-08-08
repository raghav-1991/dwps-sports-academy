/**
 * BorderBeamPanel — a card wrapped in an animated gradient border beam
 * (21st.dev "Border Beam Panel"). A conic gradient rotates behind a
 * masked 1.5px border. Styles live in index.css so the @property and
 * keyframes register once. Degrades to a clean bordered card when
 * reduced motion is preferred.
 */
export function BorderBeamPanel({
  children,
  className = '',
  duration = 9,
  delay = 0,
  radius = 'rounded-3xl',
  from = '#7ee01f',
  to = '#006335',
}) {
  return (
    <div
      className={`beam-panel relative ${radius} ${className}`}
      style={{ '--beam-dur': `${duration}s`, '--beam-delay': `-${delay}s`, '--beam-from': from, '--beam-to': to }}
    >
      <span aria-hidden className={`beam-ring pointer-events-none absolute inset-0 ${radius}`} />
      <div className={`relative ${radius}`}>{children}</div>
    </div>
  )
}

export default BorderBeamPanel
