import PageHero from '../components/layout/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import ImageTile from '../components/ui/ImageTile'
import Button from '../components/ui/Button'
import KineticGrid from '../components/showcase/KineticGrid'
import { Parallax, StaggerGroup, StaggerItem, Reveal } from '../components/motion/Parallax'
import { useEnquiry } from '../components/ui/Enquiry'
import { FACILITIES, BANNERS } from '../data/academy'

const tagColor = {
  Outdoor: 'bg-pitch-50 text-pitch-600',
  Indoor: 'bg-volt/15 text-pitch-700',
  Tech: 'bg-medal/15 text-medal',
  Support: 'bg-mist text-ink/60',
}

export default function Facilities() {
  const { openEnquiry } = useEnquiry()
  return (
    <>
      <PageHero
        image={BANNERS.facilities}
        eyebrow="Facilities"
        title="Built for real training"
        crumb="Facilities"
        intro="Purpose-built spaces and the equipment to match — everything an athlete needs to train, recover and improve."
      />

      <section className="container-x py-24">
        <StaggerGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((f, i) => (
            <StaggerItem key={f.name} className={i === 0 ? 'lg:col-span-2 lg:row-span-1' : ''}>
              <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/5 bg-white transition hover:shadow-[0_30px_60px_-36px_rgba(0,99,53,0.35)]">
                <Parallax distance={16}>
                  <ImageTile label={f.name} src={f.image} hue={148 + i * 2} index={i} aspect={i === 0 ? 'aspect-[16/7]' : 'aspect-[16/10]'} className="rounded-none" />
                </Parallax>
                <div className="flex flex-1 flex-col p-6">
                  <span className={`mb-3 inline-flex w-fit rounded-full px-3 py-1 text-[11px] font-medium ${tagColor[f.tag]}`}>{f.tag}</span>
                  <h3 className="text-xl font-bold text-ink">{f.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">{f.desc}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Equipment / tech */}
      <section className="bg-pitch-800 py-24 text-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <SectionHeading light eyebrow="Training technology" title="Data that turns effort into improvement" intro="GPS trackers, bowling and shooting machines, and video analysis mean feedback isn’t a guess — it’s measured." />
          <Reveal>
            <KineticGrid rows={5} cols={10} />
          </Reveal>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="flex flex-col items-center gap-5 rounded-3xl bg-pitch-500 p-10 text-center text-white sm:p-14">
          <h3 className="max-w-xl text-3xl font-semibold sm:text-4xl" style={{ fontWeight: 600 }}>See the campus in person</h3>
          <p className="max-w-lg text-white/70">Book a free trial and tour the grounds, nets, court and conditioning floor with a coach.</p>
          <Button variant="volt" size="lg" onClick={() => openEnquiry()} arrow>Book a visit</Button>
        </div>
      </section>
    </>
  )
}
