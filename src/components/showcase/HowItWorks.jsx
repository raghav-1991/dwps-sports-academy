import { motion } from 'framer-motion'
import { JOURNEY } from '../../data/academy'

/**
 * HowItWorks — the enrolment journey (21st.dev "How it works").
 * Numbered steps connected by a progress line that draws in on scroll.
 */
export default function HowItWorks({ steps = JOURNEY, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      {/* connecting line (desktop) */}
      <div className="absolute left-0 right-0 top-[46px] hidden md:block">
        <svg viewBox="0 0 1000 4" preserveAspectRatio="none" className="h-1 w-full">
          <line x1="0" y1="2" x2="1000" y2="2" stroke="rgba(0,99,53,0.12)" strokeWidth="4" strokeDasharray="2 8" />
          <motion.line
            x1="0" y1="2" x2="1000" y2="2"
            stroke="#7ee01f" strokeWidth="4"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          />
        </svg>
      </div>

      <div className="grid gap-8 md:grid-cols-4">
        {steps.map((s, i) => (
          <motion.div
            key={s.step}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.12, duration: 0.5 }}
            className="relative flex flex-col items-start"
          >
            <div className="relative z-10 grid h-[92px] w-[92px] place-items-center rounded-2xl bg-white ring-1 ring-pitch-500/10 shadow-[0_16px_40px_-24px_rgba(0,99,53,0.5)]">
              <span className="font-display text-3xl font-900 text-pitch-500" style={{ fontWeight: 900 }}>{s.step}</span>
              <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-volt text-[10px] font-bold text-pitch-800">{i + 1}</span>
            </div>
            <h4 className="mt-5 text-xl font-bold text-ink">{s.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-ink/60">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
