import { useParams, Navigate, Link } from 'react-router-dom'
import { Check, Clock, ArrowUpRight } from 'lucide-react'
import PageHero from '../components/layout/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import SportIcon from '../components/ui/SportIcon'
import ImageTile from '../components/ui/ImageTile'
import BorderBeamPanel from '../components/ui/BorderBeam'
import Button from '../components/ui/Button'
import { Parallax, StaggerGroup, StaggerItem, Reveal } from '../components/motion/Parallax'
import CoverflowCarousel from '../components/showcase/CoverflowCarousel'
import { useEnquiry } from '../components/ui/Enquiry'
import { SPORTS, TIMINGS, COACHES } from '../data/academy'

export default function SportDetail() {
  const { slug } = useParams()
  const { openEnquiry } = useEnquiry()
  const sport = SPORTS.find((s) => s.slug === slug)
  if (!sport) return <Navigate to="/sports" replace />

  const timings = TIMINGS.filter((t) => t.sport.toLowerCase() === sport.name.toLowerCase() || (sport.slug === 'fitness' && t.sport === 'Fitness'))
  const coaches = COACHES.filter((c) => c.sport === sport.name)
  const galleryItems = Array.from({ length: 5 }).map((_, i) => ({
    id: i,
    title: `${sport.name} session ${i + 1}`,
    image: sport.gallery[i % sport.gallery.length],
    hue: 150 + i * 2,
    icon: sport.icon,
  }))

  return (
    <>
      <PageHero
        image={sport.image}
        eyebrow={`${sport.name} academy`}
        title={sport.name}
        crumb={sport.name}
        intro={sport.tagline}
      />

      {/* Overview */}
      <section className="container-x py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-pitch-500 text-white">
              <SportIcon name={sport.icon} className="h-8 w-8" />
            </span>
            <SectionHeading className="mt-6" eyebrow="Program overview" title={`The ${sport.name} pathway`} intro={sport.overview} />
            <div className="mt-6 flex flex-wrap gap-2">
              {sport.ageGroups.map((a) => (
                <span key={a} className="rounded-full bg-mist px-4 py-1.5 text-sm font-medium text-ink/70">{a}</span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => openEnquiry(sport.name)} arrow>Enquire about {sport.name}</Button>
              <Button variant="outline" to="/timings">See all timings</Button>
            </div>
          </div>
          <Parallax distance={40}>
            <div className="relative">
              <ImageTile label={sport.name} src={sport.portrait} hue={152} icon={sport.icon} aspect="aspect-[4/5]" />
              <div className="absolute -left-5 -top-5 flex flex-wrap gap-2">
                {sport.highlights.map((h) => (
                  <span key={h} className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-pitch-600 shadow-md">{h}</span>
                ))}
              </div>
            </div>
          </Parallax>
        </div>
      </section>

      {/* Methodology / modules */}
      <section className="bg-mist py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <SectionHeading eyebrow="Curriculum" title={sport.modulesTitle} intro={`What a term in the ${sport.name} program looks like — building block by building block.`} />
          <StaggerGroup className="grid gap-4">
            {sport.methodology.map((m, i) => (
              <StaggerItem key={m}>
                <div className="flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-ink/5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-pitch-500 font-mono text-sm font-bold text-white">{`0${i + 1}`}</span>
                  <span className="text-ink/75">{m}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Benefits (fitness) */}
      {sport.benefits && (
        <section className="container-x py-24">
          <SectionHeading eyebrow="Benefits" title="What athletes gain" align="center" className="mx-auto" />
          <StaggerGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sport.benefits.map((b) => (
              <StaggerItem key={b}>
                <BorderBeamPanel className="flex h-full items-start gap-3 bg-white p-6 ring-1 ring-ink/5">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-pitch-500" />
                  <span className="text-sm text-ink/75">{b}</span>
                </BorderBeamPanel>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>
      )}

      {/* Batch timings */}
      <section className={`${sport.benefits ? 'bg-mist' : ''} py-24`}>
        <div className="container-x">
          <SectionHeading eyebrow="Batch timings" title="When we train" intro="Timings are grouped by age. Batches can fill up — enquire early to reserve a spot." />
          <div className="mt-10 overflow-hidden rounded-3xl border border-ink/5 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-pitch-800 text-white">
                <tr>
                  {['Age group', 'Days', 'Time'].map((h) => (
                    <th key={h} className="px-6 py-4 font-mono text-xs uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timings.map((t, i) => (
                  <tr key={i} className="border-t border-ink/5">
                    <td className="px-6 py-4 font-medium text-ink">{t.group}</td>
                    <td className="px-6 py-4 text-ink/60">{t.days}</td>
                    <td className="px-6 py-4"><span className="inline-flex items-center gap-1.5 text-pitch-600"><Clock className="h-4 w-4" />{t.time}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Coaches */}
      {coaches.length > 0 && (
        <section className="container-x py-24">
          <SectionHeading eyebrow="Coaching team" title={`Who coaches ${sport.name}`} />
          <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coaches.map((c) => (
              <StaggerItem key={c.name}>
                <div className="flex h-full flex-col rounded-3xl border border-ink/5 bg-white p-6">
                  <div className="flex items-center gap-4">
                    <div className="grid h-16 w-16 place-items-center rounded-2xl bg-pitch-500 font-mono text-lg font-bold text-white">{c.initials}</div>
                    <div>
                      <h4 className="text-lg font-bold text-ink">{c.name}</h4>
                      <p className="text-sm text-pitch-600">{c.role}</p>
                    </div>
                  </div>
                  <dl className="mt-5 space-y-2 text-sm text-ink/60">
                    <div className="flex justify-between gap-4"><dt className="text-ink/40">Experience</dt><dd className="text-right">{c.experience}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-ink/40">Qualification</dt><dd className="text-right">{c.qualification}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-ink/40">Focus</dt><dd className="text-right">{c.specialization}</dd></div>
                  </dl>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>
      )}

      {/* Gallery */}
      <section className="overflow-hidden bg-pitch-800 py-24 text-white">
        <div className="container-x">
          <SectionHeading light eyebrow="Gallery" title={`${sport.name} in action`} align="center" className="mx-auto" />
        </div>
        <div className="mt-12">
          <CoverflowCarousel items={galleryItems} />
        </div>
      </section>

      {/* CTA */}
      <section className="container-x py-20">
        <Reveal>
          <div className="flex flex-col items-center gap-5 rounded-3xl bg-pitch-500 p-10 text-center text-white sm:p-14">
            <SportIcon name={sport.icon} className="h-10 w-10 text-volt" />
            <h3 className="max-w-xl text-3xl font-semibold sm:text-4xl" style={{ fontWeight: 600 }}>Ready to try {sport.name}?</h3>
            <p className="max-w-lg text-white/70">Book a free trial session — no commitment. Come train, meet the coaches and see if it’s the right fit.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button variant="volt" size="lg" onClick={() => openEnquiry(sport.name)} arrow>Book a free trial</Button>
              <Link to="/sports" className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10">
                Other sports
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
