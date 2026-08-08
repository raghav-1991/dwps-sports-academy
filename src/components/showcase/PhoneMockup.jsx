import { motion } from 'framer-motion'

/**
 * PhoneMockup — a device frame (21st.dev "Phone mockups") that renders
 * a mock WhatsApp enquiry conversation, reinforcing the academy's
 * one-tap enquiry flow. Chat bubbles animate in on view.
 */
const CHAT = [
  { from: 'them', text: 'Hi! I’d like to enquire about the football academy for my 9-year-old.' },
  { from: 'us', text: 'Welcome to DWPS Sports Academy! 👋 We have a 6–10 batch, Mon–Fri, 5–6 PM.' },
  { from: 'us', text: 'Would you like to book a free trial session this week?' },
  { from: 'them', text: 'Yes please — Thursday works for us.' },
  { from: 'us', text: 'Booked! See you Thursday at 5 PM. ⚽' },
]

export default function PhoneMockup({ className = '' }) {
  return (
    <div className={`relative mx-auto w-[280px] ${className}`}>
      {/* glow */}
      <div className="absolute -inset-8 -z-10 rounded-full bg-volt/20 blur-3xl" />
      <div className="relative rounded-[2.6rem] border-[10px] border-ink bg-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]">
        {/* notch */}
        <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-ink" />
        <div className="overflow-hidden rounded-[2rem] bg-[#e6ded3]">
          {/* header */}
          <div className="flex items-center gap-3 bg-pitch-600 px-4 pb-3 pt-8 text-white">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-white/15 font-mono text-xs font-bold">DW</div>
            <div>
              <p className="text-sm font-semibold leading-tight">DWPS Sports Academy</p>
              <p className="text-[10px] text-white/70">online</p>
            </div>
          </div>
          {/* messages */}
          <div className="flex flex-col gap-2 px-3 py-4" style={{ minHeight: 360 }}>
            {CHAT.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 + i * 0.35, duration: 0.4 }}
                className={`max-w-[80%] rounded-2xl px-3 py-2 text-[11px] leading-snug shadow-sm ${
                  m.from === 'us'
                    ? 'self-end rounded-br-sm bg-[#d6f5c8] text-ink'
                    : 'self-start rounded-bl-sm bg-white text-ink'
                }`}
              >
                {m.text}
              </motion.div>
            ))}
          </div>
          {/* input bar */}
          <div className="flex items-center gap-2 bg-[#e6ded3] px-3 pb-4">
            <div className="flex-1 rounded-full bg-white px-3 py-2 text-[11px] text-ink/40">Message</div>
            <div className="grid h-8 w-8 place-items-center rounded-full bg-pitch-500 text-white">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current"><path d="M2 21l21-9L2 3v7l15 2-15 2z" /></svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
