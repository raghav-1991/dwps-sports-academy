import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import PageHero from '../components/layout/PageHero'
import SportIcon from '../components/ui/SportIcon'
import ImageTile from '../components/ui/ImageTile'
import Button from '../components/ui/Button'
import { StaggerGroup, StaggerItem, Parallax } from '../components/motion/Parallax'
import HowItWorks from '../components/showcase/HowItWorks'
import SectionHeading from '../components/ui/SectionHeading'
import { useEnquiry } from '../components/ui/Enquiry'
import { SPORTS, BANNERS } from '../data/academy'

export default function SportsPrograms() {
  const { openEnquiry } = useEnquiry()
  return (
    <>
      <PageHero
        image={BANNERS.sports}
        eyebrow="Sports programs"
        title="Choose your game"
        crumb="Sports"
        intro="Four structured programs, each with its own curriculum, coaching team and schedule. Every one is built for real, measurable progress."
      />

      <section className="container-x py-24">
        <StaggerGroup className="grid gap-8">
          {SPORTS.map((s, i) => (
            <StaggerItem key={s.slug}>
              <Link
                to={`/sports/${s.slug}`}
                className="group grid overflow-hidden rounded-3xl border border-ink/5 bg-white transition-all duration-300 hover:border-pitch-500/20 hover:shadow-[0_40px_80px_-40px_rgba(0,99,53,0.35)] lg:grid-cols-[1.1fr_1.4fr]"
              >
                <Parallax distance={20} className={i % 2 ? 'lg:order-2' : ''}>
                  <ImageTile label={s.name} src={s.image} hue={150 + i * 3} icon={s.icon} index={i} aspect="aspect-[16/10] lg:h-full" className="h-full rounded-none" />
                </Parallax>
                <div className="flex flex-col justify-center p-8 sm:p-12">
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-pitch-50 text-pitch-500">
                      <SportIcon name={s.icon} className="h-6 w-6" />
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-pitch-500">Program 0{i + 1}</span>
                  </div>
                  <h2 className="mt-5 text-4xl font-900 text-ink" style={{ fontWeight: 900 }}>{s.name}</h2>
                  <p className="mt-2 text-lg text-pitch-600">{s.tagline}</p>
                  <p className="mt-4 max-w-xl leading-relaxed text-ink/60">{s.overview}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {s.ageGroups.map((a) => (
                      <span key={a} className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-ink/60">{a}</span>
                    ))}
                  </div>
                  <span className="mt-7 inline-flex items-center gap-1.5 font-medium text-pitch-600">
                    View {s.name} program
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <section className="bg-mist py-24">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" title="Getting started is simple" align="center" className="mx-auto" />
          <div className="mt-14"><HowItWorks /></div>
          <div className="mt-14 text-center">
            <Button size="lg" onClick={() => openEnquiry()} arrow>Book a free trial</Button>
          </div>
        </div>
      </section>
    </>
  )
}
