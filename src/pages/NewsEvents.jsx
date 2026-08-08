import { Calendar, ArrowUpRight } from 'lucide-react'
import PageHero from '../components/layout/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import ImageTile from '../components/ui/ImageTile'
import Button from '../components/ui/Button'
import { Parallax, StaggerGroup, StaggerItem, Reveal } from '../components/motion/Parallax'
import { useEnquiry } from '../components/ui/Enquiry'
import { NEWS, BANNERS } from '../data/academy'

const badgeColor = {
  Camp: 'bg-pitch-500 text-white',
  Tournament: 'bg-medal text-white',
  Batch: 'bg-volt text-pitch-800',
  Event: 'bg-ink text-white',
}

export default function NewsEvents() {
  const { openEnquiry } = useEnquiry()
  const [featured, ...rest] = NEWS
  return (
    <>
      <PageHero
        image={BANNERS.news}
        eyebrow="News & events"
        title="What’s coming up"
        crumb="News"
        intro="Camps, tournaments, holiday batches and open days — everything happening at the academy this season."
      />

      <section className="container-x py-24">
        {/* Featured */}
        <Reveal>
          <div className="grid overflow-hidden rounded-3xl border border-ink/5 bg-white lg:grid-cols-2">
            <Parallax distance={18}>
              <ImageTile label={featured.title} src={featured.image} hue={150} aspect="aspect-[16/10] lg:h-full" className="h-full rounded-none" />
            </Parallax>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <div className="flex items-center gap-3">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeColor[featured.badge]}`}>{featured.badge}</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink/50"><Calendar className="h-3.5 w-3.5" />{featured.date}</span>
              </div>
              <h2 className="mt-5 text-4xl font-900 text-ink" style={{ fontWeight: 900 }}>{featured.title}</h2>
              <p className="mt-4 max-w-lg leading-relaxed text-ink/60">{featured.desc}</p>
              <div className="mt-7">
                <Button onClick={() => openEnquiry()} arrow>{featured.cta}</Button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Rest */}
        <StaggerGroup className="mt-8 grid gap-6 md:grid-cols-3">
          {rest.map((n, i) => (
            <StaggerItem key={n.title}>
              <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/5 bg-white transition hover:-translate-y-1 hover:shadow-[0_30px_60px_-36px_rgba(0,99,53,0.35)]">
                <ImageTile label={n.title} src={n.image} hue={148 + i * 3} index={i} aspect="aspect-[16/10]" className="rounded-none" />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2">
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeColor[n.badge]}`}>{n.badge}</span>
                    <span className="font-mono text-[11px] text-ink/40">{n.date}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-ink">{n.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">{n.desc}</p>
                  <button onClick={() => openEnquiry()} className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-pitch-600">
                    {n.cta} <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Newsletter */}
        <div className="mt-16 flex flex-col items-center gap-5 rounded-3xl bg-pitch-800 p-10 text-center text-white sm:p-14">
          <SectionHeading light align="center" className="mx-auto" eyebrow="Stay in the loop" title="Never miss a camp or tournament" />
          <p className="max-w-lg text-white/70">Enquire once and we’ll keep you posted on upcoming programs, holiday batches and events.</p>
          <Button variant="volt" size="lg" onClick={() => openEnquiry()} arrow>Get updates</Button>
        </div>
      </section>
    </>
  )
}
