/**
 * Marquee — infinite horizontal scroller. Duplicates its children so
 * the loop is seamless; pauses on hover.
 */
export default function Marquee({ children, duration = '38s', reverse = false, className = '' }) {
  return (
    <div className={`marquee-group group relative flex overflow-hidden mask-fade-x ${className}`}>
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden={i === 1}
          className={`marquee-track flex shrink-0 items-center gap-[var(--gap)] pr-[var(--gap)] ${reverse ? 'reverse' : ''}`}
          style={{ '--duration': duration }}
        >
          {children}
        </div>
      ))}
    </div>
  )
}
