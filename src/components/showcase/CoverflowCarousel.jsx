import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import ImageTile from '../ui/ImageTile'

/**
 * CoverflowCarousel — a 3D cover-flow (21st.dev "Coverflow Carousel").
 * The active slide faces forward; neighbours rotate away in 3D with
 * depth and dimming. Navigate with arrows, dots, or by clicking a side card.
 */
export default function CoverflowCarousel({ items = [], className = '' }) {
  const [active, setActive] = useState(0)
  const n = items.length
  const go = (dir) => setActive((a) => (a + dir + n) % n)

  return (
    <div className={`relative ${className}`}>
      <div
        className="relative mx-auto flex h-[360px] w-full max-w-4xl items-center justify-center sm:h-[420px]"
        style={{ perspective: '1600px' }}
      >
        {items.map((item, i) => {
          // shortest signed distance around the ring
          let offset = i - active
          if (offset > n / 2) offset -= n
          if (offset < -n / 2) offset += n
          const abs = Math.abs(offset)
          const visible = abs <= 2
          return (
            <motion.button
              key={item.id ?? i}
              onClick={() => setActive(i)}
              aria-label={`Show ${item.title}`}
              className="absolute h-[300px] w-[240px] origin-center overflow-hidden rounded-3xl sm:h-[360px] sm:w-[300px]"
              animate={{
                x: `${offset * 56}%`,
                rotateY: offset * -34,
                scale: 1 - abs * 0.14,
                z: -abs * 220,
                opacity: visible ? 1 - abs * 0.28 : 0,
                filter: `brightness(${1 - abs * 0.22})`,
              }}
              transition={{ type: 'spring', stiffness: 200, damping: 28 }}
              style={{
                transformStyle: 'preserve-3d',
                zIndex: 10 - abs,
                pointerEvents: visible ? 'auto' : 'none',
                boxShadow: offset === 0 ? '0 40px 80px -30px rgba(0,99,53,0.55)' : '0 20px 40px -24px rgba(0,0,0,0.4)',
              }}
            >
              <ImageTile label={item.caption ? undefined : item.title} src={item.image} alt={item.title} hue={item.hue ?? 152} icon={item.icon} index={i} aspect="h-full w-full" className="h-full w-full" />
              {item.caption && offset === 0 && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-5 text-left">
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="text-xs text-white/70">{item.caption}</p>
                </div>
              )}
            </motion.button>
          )
        })}
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button onClick={() => go(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-pitch-500/20 text-pitch-600 transition hover:bg-pitch-500 hover:text-white" aria-label="Previous">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${i === active ? 'w-7 bg-pitch-500' : 'w-2 bg-pitch-500/25 hover:bg-pitch-500/50'}`}
            />
          ))}
        </div>
        <button onClick={() => go(1)} className="grid h-11 w-11 place-items-center rounded-full border border-pitch-500/20 text-pitch-600 transition hover:bg-pitch-500 hover:text-white" aria-label="Next">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
