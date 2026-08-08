import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, MessageCircle } from 'lucide-react'
import PageHero from '../components/layout/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import ImageTile from '../components/ui/ImageTile'
import { StaggerGroup, StaggerItem } from '../components/motion/Parallax'
import { useEnquiry } from '../components/ui/Enquiry'
import { FAQS, waLink, BANNERS } from '../data/academy'

const groups = [...new Set(FAQS.map((f) => f.group))]

export default function FAQs() {
  const [openId, setOpenId] = useState(0)
  const [group, setGroup] = useState('All')
  const { openEnquiry } = useEnquiry()
  const list = group === 'All' ? FAQS : FAQS.filter((f) => f.group === group)

  return (
    <>
      <PageHero
        image={BANNERS.faqs}
        eyebrow="FAQs"
        title="Questions, answered"
        crumb="FAQs"
        intro="Everything parents usually ask about admissions, timings, fees and trials. Still unsure? We’re a message away."
      />

      <section className="container-x py-24">
        <div className="grid gap-12 lg:grid-cols-[280px_1fr]">
          {/* Sidebar filter */}
          <aside>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-pitch-500">Browse by topic</p>
            <div className="flex flex-wrap gap-2 lg:flex-col lg:items-start">
              {['All', ...groups].map((g) => (
                <button
                  key={g}
                  onClick={() => { setGroup(g); setOpenId(0) }}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    group === g ? 'bg-pitch-500 text-white' : 'bg-mist text-ink/60 hover:bg-pitch-50 hover:text-pitch-600'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </aside>

          {/* Accordion */}
          <StaggerGroup className="space-y-3">
            {list.map((f, i) => {
              const open = openId === i
              return (
                <StaggerItem key={f.q}>
                  <div className="overflow-hidden rounded-2xl border border-ink/5 bg-white">
                    <button
                      onClick={() => setOpenId(open ? -1 : i)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                      aria-expanded={open}
                    >
                      <span className="text-lg font-semibold text-ink">{f.q}</span>
                      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition ${open ? 'rotate-45 bg-pitch-500 text-white' : 'bg-mist text-pitch-600'}`}>
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <p className="px-6 pb-6 leading-relaxed text-ink/60">{f.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerGroup>
        </div>

        {/* Still have questions */}
        <div className="mt-16 grid items-stretch overflow-hidden rounded-3xl bg-pitch-500 text-white lg:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col justify-center gap-6 p-10 sm:p-12">
            <div>
              <h3 className="text-3xl font-semibold" style={{ fontWeight: 600 }}>Still have a question?</h3>
              <p className="mt-2 max-w-md text-white/70">Message us on WhatsApp or send an enquiry — our admissions team replies quickly.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="volt" onClick={() => openEnquiry()} arrow>Enquire</Button>
              <a href={waLink()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
          <ImageTile
            src="/images/students/portrait.jpg"
            alt="A DWPS student with a championship trophy"
            hue={150}
            aspect="aspect-[4/3] lg:h-full lg:aspect-auto"
            className="h-full rounded-none"
          />
        </div>
      </section>
    </>
  )
}
