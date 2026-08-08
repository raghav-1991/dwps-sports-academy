import { useState } from 'react'
import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

/**
 * CardFanCarousel — cards spread like a hand fanned open (21st.dev
 * "Card fan Carousel"). The active card sits upright at the front;
 * the rest fan out behind it. Click any card to bring it forward.
 */
export default function CardFanCarousel({ items = [], className = '' }) {
  const [active, setActive] = useState(Math.floor(items.length / 2))
  const n = items.length

  return (
    <div className={`relative ${className}`}>
      <div className="relative mx-auto flex h-[420px] w-full max-w-3xl items-end justify-center">
        {items.map((t, i) => {
          const offset = i - active
          const abs = Math.abs(offset)
          const isActive = offset === 0
          return (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Read testimonial from ${t.name}`}
              className="absolute bottom-0 w-[280px] origin-bottom cursor-pointer rounded-3xl border border-pitch-500/10 bg-white p-6 text-left shadow-[0_24px_60px_-30px_rgba(0,99,53,0.5)] sm:w-[320px]"
              animate={{
                rotate: offset * 7,
                x: offset * 62,
                y: abs * 18,
                scale: isActive ? 1 : 0.94 - abs * 0.02,
                zIndex: n - abs,
                filter: isActive ? 'brightness(1)' : 'brightness(0.97)',
              }}
              transition={{ type: 'spring', stiffness: 220, damping: 26 }}
              style={{ zIndex: n - abs }}
            >
              <Quote className="h-7 w-7 text-volt-deep" />
              <p className="mt-3 text-[15px] leading-relaxed text-ink/80">{t.quote}</p>
              <div className="mt-5 flex items-center gap-3 border-t border-ink/5 pt-4">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-pitch-500 font-mono text-sm font-bold text-white">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-ink/50">{t.role}</p>
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>

      <div className="mt-6 flex items-center justify-center gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`Testimonial ${i + 1}`}
            className={`h-2 rounded-full transition-all ${i === active ? 'w-7 bg-pitch-500' : 'w-2 bg-pitch-500/25 hover:bg-pitch-500/50'}`}
          />
        ))}
      </div>
    </div>
  )
}
