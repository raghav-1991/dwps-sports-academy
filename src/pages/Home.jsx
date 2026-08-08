import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, ShieldCheck, Users, Trophy, Clock, Sparkles } from 'lucide-react'

import Button from '../components/ui/Button'
import SectionHeading from '../components/ui/SectionHeading'
import SportIcon from '../components/ui/SportIcon'
import ImageTile from '../components/ui/ImageTile'
import BorderBeamPanel from '../components/ui/BorderBeam'
import { Parallax, Reveal, StaggerGroup, StaggerItem } from '../components/motion/Parallax'
import { useEnquiry } from '../components/ui/Enquiry'

import CoverflowCarousel from '../components/showcase/CoverflowCarousel'
import CardFanCarousel from '../components/showcase/CardFanCarousel'
import HowItWorks from '../components/showcase/HowItWorks'
import KineticGrid from '../components/showcase/KineticGrid'
import PhoneMockup from '../components/showcase/PhoneMockup'
import MarqueeAlongPath from '../components/showcase/MarqueeAlongPath'
import Marquee from '../components/showcase/Marquee'

import { SPORTS, STATS, COACHES, TESTIMONIALS, GALLERY, BANNERS } from '../data/academy'

const whyChoose = [
  { icon: ShieldCheck, title: 'Certified coaches', desc: 'Every head coach holds a recognised national or international license and is first-aid trained.' },
  { icon: Users, title: 'Small, focused batches', desc: 'Age-and-ability grouping means real coaching attention for every athlete, every session.' },
  { icon: Trophy, title: 'A clear pathway', desc: 'From first touch to competitive teams — progress is structured and tracked each term.' },
  { icon: Clock, title: 'Reliable schedules', desc: 'Consistent timings, transparent communication and a safe, supervised environment.' },
]

export default function Home() {
  const { openEnquiry } = useEnquiry()

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-pitch-800 pt-28 text-white">
        {/* Campus photo under a transparent pitch-600 wash, so the hero reads
            as brand green rather than merely dark. The sky is blown out
            (luminance 0.80 across the top band) exactly where the eyebrow and
            headline sit, so the wash is heaviest there and opens up over the
            darker building below. Uniform left-to-right: the copy is centred,
            so every line needs the same backdrop.
            Opacity steps must be multiples of 5 — Tailwind generates no class
            for values like /92, so the overlay would silently not render.
            Measured worst case (brightest 5% of pixels): 6.3:1 — AA needs 4.5. */}
        <img
          src={BANNERS.home}
          alt=""
          aria-hidden="true"
          fetchpriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-pitch-600/90 via-pitch-600/75 to-pitch-600/85" />
        <div className="absolute inset-0 bg-grid-pitch opacity-[0.15]" />
        <div className="absolute left-1/2 top-16 h-96 w-96 -translate-x-1/2 rounded-full bg-volt/10 blur-3xl" />
        <div className="container-x relative pb-20 pt-10 lg:pb-28">
          <div className="mx-auto max-w-4xl text-center">
            <motion.p
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              // volt-light, not volt: the eyebrow is 12px, so it needs 4.5:1
              // and plain volt only reaches 3.9:1 against the green wash
              className="eyebrow justify-center text-volt-light"
            >
              <Sparkles className="h-3.5 w-3.5" /> Delhi World Public School
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-4 text-balance text-6xl font-semibold leading-[0.9] tracking-[3px] sm:text-7xl md:text-8xl"
              style={{ fontWeight: 600 }}
            >
              Train. Compete.<br /><span className="text-volt">Excel.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}
              className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70"
            >
              A sports academy built around every child’s growth — certified coaching in football, cricket, basketball and conditioning, on facilities made for real progress.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              <Button variant="volt" size="lg" onClick={() => openEnquiry()} arrow>Book a free trial</Button>
              <Button variant="outline" size="lg" to="/sports" className="border-white/25 text-white hover:bg-white/10 hover:border-white/40">Explore sports</Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.4 }}
              className="mx-auto mt-12 grid max-w-3xl grid-cols-4 gap-4 border-t border-white/10 pt-6"
            >
              {STATS.map((s) => (
                <div key={s.label} className="text-center">
                  <p className="font-display text-3xl font-semibold text-volt sm:text-4xl" style={{ fontWeight: 600 }}>{s.value}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-wide text-white/70">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* keyword marquee */}
        <div className="pitch-line border-t border-white/10 bg-pitch-700 py-5">
          <Marquee duration="34s">
            {['First touch', 'Game IQ', 'Strength', 'Discipline', 'Match play', 'Recovery', 'Teamwork', 'Confidence'].map((w, i) => (
              <span key={i} className="flex items-center gap-6 font-display text-xl font-semibold uppercase tracking-tight text-white/70" style={{ fontWeight: 600 }}>
                {w} <span className="text-volt">✦</span>
              </span>
            ))}
          </Marquee>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────── */}
      <section className="container-x py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Parallax distance={40}>
            <div className="relative">
              {/* 3/2 matches the photo's native 1.51:1 — a 4/5 portrait frame
                  would crop away the players on both sides */}
              <ImageTile label="On the pitch" src="/images/home/pitch.jpg" alt="DWPS students running a ball drill on the school ground" hue={152} aspect="aspect-[3/2]" className="w-full" />
              <BorderBeamPanel className="absolute -bottom-6 -right-6 w-52 bg-white p-5 shadow-xl" radius="rounded-2xl">
                <p className="font-display text-4xl font-900 text-pitch-500" style={{ fontWeight: 900 }}>12 yrs</p>
                <p className="mt-1 text-sm text-ink/60">shaping young athletes on and off the field</p>
              </BorderBeamPanel>
            </div>
          </Parallax>

          <div>
            <SectionHeading
              eyebrow="About the academy"
              title="Where potential meets a plan"
              intro="DWPS Sports Academy gives young athletes structure, certified coaching and a real pathway. We believe sport builds more than skill — it builds discipline, confidence and character that lasts a lifetime."
            />
            <StaggerGroup className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                'Age-and-ability grouped batches',
                'Certified, first-aid-trained coaches',
                'Term-by-term progress tracking',
                'Safe, supervised, well-equipped campus',
              ].map((t) => (
                <StaggerItem key={t} className="flex items-start gap-3 rounded-2xl bg-mist p-4">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-pitch-500 text-white text-xs">✓</span>
                  <span className="text-sm text-ink/75">{t}</span>
                </StaggerItem>
              ))}
            </StaggerGroup>
            <div className="mt-8">
              <Button to="/about" variant="ghost" arrow>More about us</Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── SPORTS OFFERED ───────────────────────────────── */}
      <section className="bg-mist py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Sports offered" title="Four programs. One standard." intro="Pick a path — each sport runs its own structured curriculum, coaching team and batch schedule." />
          <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SPORTS.map((s) => (
              <StaggerItem key={s.slug}>
                <Link to={`/sports/${s.slug}`} className="group flex h-full flex-col rounded-3xl border border-ink/5 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-pitch-500/20 hover:shadow-[0_30px_60px_-30px_rgba(0,99,53,0.4)]">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-pitch-50 text-pitch-500 transition group-hover:bg-pitch-500 group-hover:text-white">
                    <SportIcon name={s.icon} className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-ink">{s.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">{s.tagline}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-pitch-600">
                    View program <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ── WHY CHOOSE (Kinetic Grid) ────────────────────── */}
      <section className="container-x py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading eyebrow="Why choose us" title="Coaching that actually compounds" intro="Move your cursor across the field — like our athletes, every cell responds to attention. Here’s what makes the difference." />
            <Parallax distance={30} className="mt-8">
              <KineticGrid />
            </Parallax>
          </div>
          <StaggerGroup className="grid gap-4 sm:grid-cols-2">
            {whyChoose.map((w) => (
              <StaggerItem key={w.title}>
                <BorderBeamPanel className="h-full bg-white p-6 ring-1 ring-ink/5" duration={10}>
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-pitch-500 text-white">
                    <w.icon className="h-6 w-6" />
                  </div>
                  <h4 className="mt-4 text-lg font-bold text-ink">{w.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">{w.desc}</p>
                </BorderBeamPanel>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ── FEATURED COACHES (Coverflow) ─────────────────── */}
      <section className="overflow-hidden bg-pitch-800 py-24 text-white">
        <div className="container-x">
          <SectionHeading light eyebrow="Featured coaches" title="Learn from people who’ve done it" intro="Our coaching team blends elite qualifications with a genuine love of teaching young athletes." align="center" className="mx-auto" />
        </div>
        <div className="mt-14">
          <CoverflowCarousel
            items={COACHES.slice(0, 5).map((c, i) => ({
              id: i,
              title: c.name,
              caption: c.role,
              hue: 150 + i * 3,
              // the discipline, not a portrait — see the COACHES note in academy.js
              image: SPORTS.find((s) => s.name === c.sport)?.image,
              icon: c.sport === 'Fitness' ? 'fitness' : c.sport.toLowerCase(),
            }))}
          />
        </div>
        <div className="container-x mt-10 text-center">
          <Button variant="volt" to="/coaches" arrow>Meet the full team</Button>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────── */}
      <section className="container-x py-24">
        <SectionHeading eyebrow="How it works" title="From enquiry to first session in four steps" align="center" className="mx-auto" />
        <div className="mt-14">
          <HowItWorks />
        </div>
      </section>

      {/* ── ACHIEVEMENTS STRIP ───────────────────────────── */}
      <section className="bg-mist py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading eyebrow="Student achievements" title="Results that speak" intro="Titles are the by-product of consistent, well-coached work — here’s a snapshot." />
          <StaggerGroup className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {STATS.map((s) => (
              <StaggerItem key={s.label}>
                <div className="rounded-2xl bg-white p-6 text-center ring-1 ring-ink/5">
                  <p className="font-display text-4xl font-900 text-pitch-500" style={{ fontWeight: 900 }}>{s.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-wide text-ink/50">{s.label}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ── GALLERY PREVIEW ──────────────────────────────── */}
      <section className="container-x py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Gallery" title="A look inside the academy" />
          <Button to="/gallery" variant="outline" arrow>Open full gallery</Button>
        </div>
        <StaggerGroup className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {GALLERY.slice(0, 8).map((g, i) => (
            <StaggerItem key={g.id}>
              <Parallax distance={i % 2 ? 24 : -24}>
                <ImageTile label={g.title} src={g.image} hue={g.hue} index={i} aspect={i % 3 === 0 ? 'aspect-[3/4]' : 'aspect-square'} />
              </Parallax>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* ── TESTIMONIALS (Card fan) ──────────────────────── */}
      <section className="bg-mist py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Testimonials" title="Parents and athletes, in their words" align="center" className="mx-auto" />
        </div>
        <div className="mt-12">
          <CardFanCarousel items={TESTIMONIALS} />
        </div>
      </section>

      {/* ── CTA (Phone mockup + Marquee along path) ──────── */}
      <section className="relative overflow-hidden bg-pitch-800 py-24 text-white">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-90">
          <MarqueeAlongPath />
        </div>
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading light eyebrow="Enquire now" title="One tap to your child’s first session" intro="Send an enquiry and our admissions team will set up a free trial. Prefer to chat? We’re a WhatsApp message away." />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="volt" size="lg" onClick={() => openEnquiry()} arrow>Book a free trial</Button>
              <Button variant="outline" size="lg" to="/contact" className="border-white/25 text-white hover:bg-white/10">Contact us</Button>
            </div>
          </div>
          <Reveal>
            <PhoneMockup />
          </Reveal>
        </div>
      </section>
    </>
  )
}
