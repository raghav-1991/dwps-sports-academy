import { useRef, useState } from 'react'

/**
 * KineticGrid — a grid of cells that respond to the pointer (21st.dev
 * "Kinetic Grid"). Cells near the cursor brighten and lift; a soft
 * spotlight follows the pointer. Falls back to a calm static grid when
 * the pointer isn't present (touch / reduced motion).
 */
export default function KineticGrid({ rows = 6, cols = 12, className = '' }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: -999, y: -999, active: false })

  const onMove = (e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true })
  }

  const cells = Array.from({ length: rows * cols })

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative overflow-hidden rounded-3xl bg-pitch-800 ${className}`}
      style={{ height: 320 }}
    >
      {/* spotlight */}
      <div
        className="pointer-events-none absolute h-64 w-64 rounded-full transition-opacity duration-300"
        style={{
          left: pos.x - 128,
          top: pos.y - 128,
          opacity: pos.active ? 1 : 0,
          background: 'radial-gradient(circle, rgba(126,224,31,0.35), transparent 65%)',
        }}
      />
      <div
        className="grid h-full w-full gap-[3px] p-[3px]"
        style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}
      >
        {cells.map((_, i) => {
          const r = Math.floor(i / cols)
          const c = i % cols
          return <Cell key={i} pos={pos} refEl={ref} cols={cols} rows={rows} r={r} c={c} />
        })}
      </div>
    </div>
  )
}

function Cell({ pos, refEl, cols, rows, r, c }) {
  const rect = refEl.current?.getBoundingClientRect()
  let intensity = 0
  if (rect && pos.active) {
    const cellW = rect.width / cols
    const cellH = rect.height / rows
    const cx = c * cellW + cellW / 2
    const cy = r * cellH + cellH / 2
    const dist = Math.hypot(pos.x - cx, pos.y - cy)
    intensity = Math.max(0, 1 - dist / 180)
  }
  return (
    <div
      className="rounded-[4px] transition-[background-color,transform] duration-200"
      style={{
        backgroundColor: `rgba(126,224,31,${0.05 + intensity * 0.6})`,
        transform: `scale(${1 + intensity * 0.12})`,
      }}
    />
  )
}
