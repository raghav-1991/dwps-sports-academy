import { useState } from 'react'
import { Clock, Calendar, Users } from 'lucide-react'
import PageHero from '../components/layout/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import SportIcon from '../components/ui/SportIcon'
import Button from '../components/ui/Button'
import ImageTile from '../components/ui/ImageTile'
import { Parallax, Reveal, StaggerGroup, StaggerItem } from '../components/motion/Parallax'
import { useEnquiry } from '../components/ui/Enquiry'
import { TIMINGS, SPORTS, BANNERS } from '../data/academy'

const iconFor = (sport) => SPORTS.find((s) => s.name.toLowerCase() === sport.toLowerCase())?.icon || 'football'
const filters = ['All', ...[...new Set(TIMINGS.map((t) => t.sport))]]

export default function BatchTimings() {
  const [filter, setFilter] = useState('All')
  const { openEnquiry } = useEnquiry()
  const rows = filter === 'All' ? TIMINGS : TIMINGS.filter((t) => t.sport === filter)

  return (
    <>
      <PageHero
        image={BANNERS.timings}
        eyebrow="Batch timings"
        title="Find your slot"
        crumb="Timings"
        intro="All batches at a glance. Most sport sessions run after school on weekday evenings; conditioning runs early morning."
      />

      <section className="container-x py-24">
        <div className="mb-10 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                filter === f ? 'bg-pitch-500 text-white' : 'bg-mist text-ink/60 hover:bg-pitch-50 hover:text-pitch-600'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Table (desktop) */}
        <Reveal className="hidden overflow-hidden rounded-3xl border border-ink/5 md:block">
          <table className="w-full text-left">
            <thead className="bg-pitch-800 text-white">
              <tr>
                {['Sport', 'Age group', 'Days', 'Time'].map((h) => (
                  <th key={h} className="px-6 py-4 font-mono text-xs uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white">
              {rows.map((t, i) => (
                <tr key={i} className="border-t border-ink/5 transition hover:bg-mist/60">
                  <td className="px-6 py-5">
                    <span className="inline-flex items-center gap-3 font-semibold text-ink">
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-pitch-50 text-pitch-500"><SportIcon name={iconFor(t.sport)} className="h-5 w-5" /></span>
                      {t.sport}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-ink/60">{t.group}</td>
                  <td className="px-6 py-5 text-ink/60">{t.days}</td>
                  <td className="px-6 py-5"><span className="inline-flex items-center gap-1.5 font-medium text-pitch-600"><Clock className="h-4 w-4" />{t.time}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        {/* Cards (mobile) */}
        <StaggerGroup className="grid gap-4 md:hidden">
          {rows.map((t, i) => (
            <StaggerItem key={i}>
              <div className="rounded-2xl border border-ink/5 bg-white p-5">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-pitch-50 text-pitch-500"><SportIcon name={iconFor(t.sport)} className="h-5 w-5" /></span>
                  <div>
                    <p className="font-bold text-ink">{t.sport}</p>
                    <p className="text-xs text-ink/50">{t.group}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="inline-flex items-center gap-1.5 text-ink/60"><Calendar className="h-4 w-4" />{t.days}</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-pitch-600"><Clock className="h-4 w-4" />{t.time}</span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Who trains when */}
        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <Parallax distance={24} className="grid grid-cols-2 gap-4">
            <ImageTile label="Junior batches" src="/images/students/warmup.jpg" alt="Junior students in a football training session" hue={150} aspect="aspect-[4/5]" />
            <ImageTile label="Senior batches" src="/images/students/teens.jpg" alt="Senior students during an inter-school football match" hue={154} index={1} aspect="aspect-[4/5]" className="mt-8" />
          </Parallax>
          <div>
            <SectionHeading
              eyebrow="Age groups"
              title="Every batch is built around its age group"
              intro="Junior batches run earlier in the evening and focus on fundamentals and fun. Senior batches train later and longer, with match play and conditioning built in. If you are unsure which slot fits, our coaches will place your child after the trial session."
            />
          </div>
        </div>

        {/* Info cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            { icon: Users, title: 'Grouped by age & ability', desc: 'Every batch is sized and paced for its group so coaching stays personal.' },
            { icon: Calendar, title: 'Flexible enrolment', desc: 'Join any time of year — we’ll place your child in the batch that fits.' },
            { icon: Clock, title: 'Reliable timings', desc: 'Consistent schedules with clear notice for any holiday or weather change.' },
          ].map((c) => (
            <div key={c.title} className="rounded-3xl bg-mist p-6">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-pitch-500 text-white"><c.icon className="h-6 w-6" /></div>
              <h4 className="mt-4 text-lg font-bold text-ink">{c.title}</h4>
              <p className="mt-2 text-sm text-ink/60">{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Button size="lg" onClick={() => openEnquiry()} arrow>Reserve a spot</Button>
        </div>
      </section>
    </>
  )
}
