import { Target, Eye, HeartHandshake, ShieldCheck, Building2 } from 'lucide-react'
import PageHero from '../components/layout/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import ImageTile from '../components/ui/ImageTile'
import BorderBeamPanel from '../components/ui/BorderBeam'
import Button from '../components/ui/Button'
import { Parallax, Reveal, StaggerGroup, StaggerItem } from '../components/motion/Parallax'
import { useEnquiry } from '../components/ui/Enquiry'
import { STATS, BANNERS } from '../data/academy'

// Facility thumbnails, in the same order as the labels rendered below.
const LIFE_IMAGES = [
  '/images/facilities/football-ground.jpg',
  '/images/facilities/cricket-nets.jpg',
  '/images/facilities/basketball-court.jpg',
  '/images/facilities/fitness-centre.jpg',
]

const philosophy = [
  { n: '01', title: 'Fundamentals first', desc: 'Every athlete masters the basics before specialising. Strong foundations make everything after them easier.' },
  { n: '02', title: 'Coach, don’t just drill', desc: 'We teach decision-making and game understanding — not just repetition. Athletes learn to think for themselves.' },
  { n: '03', title: 'Whole-athlete development', desc: 'Strength, recovery, mindset and habits sit alongside skill. We develop people, not just players.' },
  { n: '04', title: 'Measure to improve', desc: 'Progress is reviewed every term with clear, honest feedback for the athlete and the family.' },
]

const safety = [
  'First-aid-trained staff at every session',
  'Secure, supervised premises',
  'Clear child-protection protocols',
  'Supervised drop-off and pick-up zone',
  'Age-appropriate loads and progressions',
  'Emergency response plan on site',
]

export default function About() {
  const { openEnquiry } = useEnquiry()
  return (
    <>
      <PageHero
        image={BANNERS.about}
        eyebrow="About us"
        title="Built for young athletes"
        crumb="About"
        intro="The official sports academy of Delhi World Public School — a place where structure, certified coaching and genuine care come together."
      />

      {/* Overview */}
      <section className="container-x py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Parallax distance={40}>
            <ImageTile label="Academy overview" src="/images/about/overview.jpg" alt="DWPS students on the school football ground" hue={150} aspect="aspect-[4/5]" loading="eager" />
          </Parallax>
          <div>
            <SectionHeading
              eyebrow="Overview"
              title="A serious setup with a human heart"
              intro="For over a decade, DWPS Sports Academy has helped young athletes fall in love with sport and grow through it. We run structured programs across football, cricket, basketball and conditioning — grouped by age and ability so every child is challenged at the right level."
            />
            <p className="mt-5 text-ink/60 leading-relaxed">
              What sets us apart isn’t just the facilities or the licenses on our coaches’ walls — it’s the belief that a well-coached young athlete carries discipline, confidence and teamwork into every part of life.
            </p>
            <StaggerGroup className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {STATS.map((s) => (
                <StaggerItem key={s.label}>
                  <div className="rounded-2xl bg-mist p-4 text-center">
                    <p className="font-display text-2xl font-900 text-pitch-500" style={{ fontWeight: 900 }}>{s.value}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-wide text-ink/50">{s.label}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-mist py-24">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            { icon: Eye, tag: 'Vision', title: 'Every child, an athlete for life', desc: 'To be the region’s most trusted youth sports academy — a place where children discover their potential and carry a love of sport far beyond their years with us.' },
            { icon: Target, tag: 'Mission', title: 'Coach the person, grow the player', desc: 'To deliver structured, certified, age-appropriate coaching that develops skill, character and confidence — safely, consistently and with genuine care.' },
          ].map((v) => (
            <Reveal key={v.tag}>
              <BorderBeamPanel className="h-full bg-white p-8 ring-1 ring-ink/5">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-pitch-500 text-white">
                  <v.icon className="h-7 w-7" />
                </div>
                <p className="mt-6 eyebrow">{v.tag}</p>
                <h3 className="mt-2 text-3xl font-semibold text-ink" style={{ fontWeight: 600 }}>{v.title}</h3>
                <p className="mt-4 leading-relaxed text-ink/60">{v.desc}</p>
              </BorderBeamPanel>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Training philosophy */}
      <section className="container-x py-24">
        <SectionHeading eyebrow="Training philosophy" title="Four principles behind every session" intro="These aren’t slogans on a wall — they shape how our coaches plan, teach and review." />
        <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {philosophy.map((p) => (
            <StaggerItem key={p.n}>
              <div className="flex h-full flex-col rounded-3xl border border-ink/5 bg-white p-6">
                <span className="font-display text-5xl font-900 text-pitch-100" style={{ fontWeight: 900 }}>{p.n}</span>
                <h4 className="mt-4 text-xl font-bold text-ink">{p.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{p.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Infrastructure */}
      <section className="bg-pitch-800 py-24 text-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading light eyebrow="Infrastructure" title="Facilities that match the ambition" intro="A full-size ground, turf nets, an indoor court and a supervised conditioning floor — plus the tech to measure and improve." />
            <div className="mt-8 flex items-center gap-4">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-volt">
                <Building2 className="h-7 w-7" />
              </div>
              <p className="max-w-sm text-sm text-white/70">Purpose-built spaces for every program, maintained to a standard young athletes deserve.</p>
            </div>
            <div className="mt-8">
              <Button variant="volt" to="/facilities" arrow>Tour the facilities</Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {['Football ground', 'Cricket nets', 'Indoor court', 'Fitness centre'].map((l, i) => (
              <Parallax key={l} distance={i % 2 ? 30 : -30}>
                <ImageTile label={l} src={LIFE_IMAGES[i]} hue={150 + i * 2} index={i} aspect="aspect-square" />
              </Parallax>
            ))}
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="container-x py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          <SectionHeading eyebrow="Safety standards" title="Safety is the first program we run" intro="Parents trust us with what matters most. We take that seriously, every single day." />
          <StaggerGroup className="grid gap-3 sm:grid-cols-2">
            {safety.map((s) => (
              <StaggerItem key={s}>
                <div className="flex items-start gap-3 rounded-2xl bg-mist p-4">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-pitch-500" />
                  <span className="text-sm text-ink/75">{s}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
        <div className="mt-16 flex flex-col items-center gap-5 rounded-3xl bg-pitch-500 p-10 text-center text-white">
          <HeartHandshake className="h-10 w-10 text-volt" />
          <h3 className="max-w-xl text-3xl font-semibold" style={{ fontWeight: 600 }}>Come see it for yourself</h3>
          <p className="max-w-lg text-white/70">Book a free trial and tour the campus — meet the coaches and watch a live session before you decide.</p>
          <Button variant="volt" size="lg" onClick={() => openEnquiry()} arrow>Book a free trial</Button>
        </div>
      </section>
    </>
  )
}
