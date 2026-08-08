import { useState } from 'react'
import { Award, GraduationCap, Clock, Target } from 'lucide-react'
import PageHero from '../components/layout/PageHero'
import BorderBeamPanel from '../components/ui/BorderBeam'
import ImageTile from '../components/ui/ImageTile'
import Button from '../components/ui/Button'
import { StaggerGroup, StaggerItem } from '../components/motion/Parallax'
import { useEnquiry } from '../components/ui/Enquiry'
import { COACHES, SPORTS, BANNERS } from '../data/academy'

const filters = ['All', ...SPORTS.map((s) => s.name)]

export default function CoachingTeam() {
  const [filter, setFilter] = useState('All')
  const { openEnquiry } = useEnquiry()
  const list = filter === 'All' ? COACHES : COACHES.filter((c) => c.sport === filter)

  return (
    <>
      <PageHero
        image={BANNERS.coaches}
        eyebrow="Coaching team"
        title="The people behind the progress"
        crumb="Coaches"
        intro="Certified, experienced and genuinely invested in young athletes. Meet the coaches who’ll guide your child."
      />

      <section className="container-x py-24">
        {/* Filter */}
        <div className="mb-12 flex flex-wrap gap-2">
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

        <StaggerGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => (
            <StaggerItem key={c.name}>
              <BorderBeamPanel className="flex h-full flex-col bg-white ring-1 ring-ink/5" duration={11}>
                <div className="flex items-center gap-4 p-6 pb-4">
                  <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-pitch-500 to-pitch-700 font-display text-2xl font-900 text-white" style={{ fontWeight: 900 }}>
                    {c.initials}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-ink">{c.name}</h3>
                    <p className="text-sm text-pitch-600">{c.role}</p>
                  </div>
                </div>
                <div className="space-y-3 border-t border-ink/5 px-6 py-5 text-sm">
                  <Row icon={GraduationCap} label="Qualification" value={c.qualification} />
                  <Row icon={Clock} label="Experience" value={c.experience} />
                  <Row icon={Target} label="Specialization" value={c.specialization} />
                </div>
                <div className="mt-auto border-t border-ink/5 px-6 py-4">
                  <p className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-ink/40">
                    <Award className="h-3.5 w-3.5" /> Certifications
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {c.certifications.map((cert) => (
                      <span key={cert} className="rounded-full bg-pitch-50 px-2.5 py-1 text-[11px] font-medium text-pitch-600">{cert}</span>
                    ))}
                  </div>
                </div>
              </BorderBeamPanel>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-16 grid items-center overflow-hidden rounded-3xl bg-mist lg:grid-cols-2">
          <ImageTile
            label="Coaching in session"
            src="/images/students/learning.jpg"
            alt="A teacher with DWPS students and their awards"
            hue={150}
            aspect="aspect-[16/10] lg:h-full"
            className="h-full rounded-none"
          />
          <div className="flex flex-col items-start gap-4 p-10 sm:p-12">
            <h3 className="text-2xl font-semibold text-ink" style={{ fontWeight: 600 }}>Want to train with our coaches?</h3>
            <p className="max-w-md text-ink/60">Book a free trial and get matched to the right batch and coach for your child.</p>
            <Button onClick={() => openEnquiry()} arrow>Book a free trial</Button>
          </div>
        </div>
      </section>
    </>
  )
}

function Row({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-pitch-500" />
      <div className="flex-1">
        <p className="text-[11px] uppercase tracking-wide text-ink/40">{label}</p>
        <p className="text-ink/75">{value}</p>
      </div>
    </div>
  )
}
