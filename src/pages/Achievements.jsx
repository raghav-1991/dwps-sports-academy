import { Trophy, Medal, Flag, Star } from 'lucide-react'
import PageHero from '../components/layout/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import BorderBeamPanel from '../components/ui/BorderBeam'
import ImageTile from '../components/ui/ImageTile'
import { StaggerGroup, StaggerItem, Reveal } from '../components/motion/Parallax'
import { ACHIEVEMENTS, STATS, BANNERS } from '../data/academy'

const kindMeta = {
  Team: { icon: Trophy, color: 'text-pitch-500', bg: 'bg-pitch-50' },
  Individual: { icon: Medal, color: 'text-medal', bg: 'bg-medal/10' },
  Milestone: { icon: Flag, color: 'text-volt-deep', bg: 'bg-volt/15' },
}

export default function Achievements() {
  return (
    <>
      <PageHero
        image={BANNERS.achievements}
        eyebrow="Achievements"
        title="Earned on the field"
        crumb="Achievements"
        intro="Titles, podiums and milestones — the by-products of consistent, well-coached work across our programs."
      />

      {/* Stat band */}
      <section className="container-x -mt-10 relative z-10">
        <StaggerGroup className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map((s) => (
            <StaggerItem key={s.label}>
              <div className="rounded-2xl bg-white p-6 text-center shadow-[0_20px_50px_-30px_rgba(0,99,53,0.4)] ring-1 ring-ink/5">
                <p className="font-display text-4xl font-900 text-pitch-500" style={{ fontWeight: 900 }}>{s.value}</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-ink/50">{s.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Timeline */}
      <section className="container-x py-24">
        <SectionHeading eyebrow="Honours & milestones" title="A record we’re proud of" intro="A season-by-season look at how the academy and its athletes keep raising the bar." />

        <div className="relative mt-14">
          {/* spine */}
          <div className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-pitch-500 via-pitch-200 to-transparent md:left-1/2 md:-translate-x-1/2" />
          <StaggerGroup className="space-y-8">
            {ACHIEVEMENTS.map((a, i) => {
              const meta = kindMeta[a.kind]
              return (
                <StaggerItem key={i}>
                  <div className={`relative flex items-start gap-6 md:w-1/2 ${i % 2 ? 'md:ml-auto md:flex-row' : 'md:flex-row-reverse md:text-right'}`}>
                    <div className={`relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${meta.bg} ${meta.color} ring-4 ring-white`}>
                      <meta.icon className="h-6 w-6" />
                    </div>
                    <BorderBeamPanel className="flex-1 bg-white p-6 ring-1 ring-ink/5" duration={12}>
                      <div className={`flex items-center gap-2 ${i % 2 ? '' : 'md:justify-end'}`}>
                        <span className="font-mono text-xs font-bold text-pitch-500">{a.year}</span>
                        <span className="rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-medium text-ink/50">{a.kind}</span>
                      </div>
                      <h3 className="mt-2 text-xl font-bold text-ink">{a.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink/60">{a.detail}</p>
                    </BorderBeamPanel>
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Certificates note */}
      <section className="bg-mist py-16">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="flex flex-col items-start gap-4">
            <Star className="h-8 w-8 text-medal" />
            <h3 className="max-w-xl text-2xl font-semibold text-ink" style={{ fontWeight: 600 }}>Certificates & recognitions</h3>
            <p className="max-w-lg text-ink/60">Tournament certificates and official recognitions are displayed at the academy and shared with families each season.</p>
          </Reveal>
          <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
            <ImageTile label="Award ceremony" src="/images/students/medal.jpg" alt="DWPS students at a prize distribution ceremony" hue={150} aspect="aspect-[4/3]" />
            <ImageTile label="Medals day" src="/images/students/celebrate.jpg" alt="A DWPS student with a championship trophy" hue={156} index={1} aspect="aspect-[4/3]" />
          </Reveal>
        </div>
      </section>
    </>
  )
}
