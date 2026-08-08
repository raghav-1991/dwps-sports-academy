import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, Check, MessageCircle } from 'lucide-react'
import PageHero from '../components/layout/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import ImageTile from '../components/ui/ImageTile'
import { Reveal, StaggerGroup, StaggerItem } from '../components/motion/Parallax'
import { SITE, SPORTS, waLink, BANNERS } from '../data/academy'

const inputCls =
  'w-full rounded-xl border border-ink/10 bg-mist/60 px-4 py-3 text-sm text-ink outline-none transition focus:border-pitch-500 focus:bg-white'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', sport: '', message: '' })
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const details = [
    { icon: MapPin, label: 'Visit us', value: SITE.address, href: `https://maps.google.com/?q=${encodeURIComponent(SITE.mapQuery)}` },
    { icon: Phone, label: 'Call us', value: SITE.phone, href: SITE.phoneHref },
    { icon: Mail, label: 'Email us', value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: Clock, label: 'Hours', value: SITE.hours },
  ]

  return (
    <>
      <PageHero
        image={BANNERS.contact}
        eyebrow="Contact us"
        title="Let’s get started"
        crumb="Contact"
        intro="Send an enquiry, call, or message us on WhatsApp. We’ll help you find the right program and book a free trial."
      />

      <section className="container-x py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          {/* Details */}
          <div>
            <SectionHeading eyebrow="Get in touch" title="We’re here to help" intro="Whether it’s timings, fees or the right sport for your child — reach out and we’ll walk you through it." />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {details.map((d) => {
                const Wrap = d.href ? 'a' : 'div'
                return (
                  <Wrap
                    key={d.label}
                    {...(d.href ? { href: d.href, target: d.href.startsWith('http') ? '_blank' : undefined, rel: 'noreferrer' } : {})}
                    className="group flex items-start gap-3 rounded-2xl border border-ink/5 bg-white p-5 transition hover:border-pitch-500/20"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-pitch-50 text-pitch-500 transition group-hover:bg-pitch-500 group-hover:text-white">
                      <d.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] uppercase tracking-wide text-ink/40">{d.label}</p>
                      <p className="mt-0.5 text-sm font-medium text-ink/80">{d.value}</p>
                    </div>
                  </Wrap>
                )
              })}
            </div>

            <a href={waLink()} target="_blank" rel="noreferrer" className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-4 text-sm font-semibold text-white transition hover:brightness-95">
              <MessageCircle className="h-5 w-5" /> Chat with us on WhatsApp
            </a>

            {/* Map */}
            <div className="mt-6 overflow-hidden rounded-3xl border border-ink/5">
              <iframe
                title="Academy location"
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`}
              />
            </div>
          </div>

          {/* Form */}
          <Reveal>
            <div className="rounded-3xl border border-ink/5 bg-white p-8 shadow-[0_30px_70px_-40px_rgba(0,99,53,0.35)]">
              <div className="pitch-line -mx-8 -mt-8 mb-8 rounded-t-3xl bg-pitch-500 px-8 py-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-volt">Enquiry form</p>
                <h3 className="mt-1 text-2xl font-semibold text-white" style={{ fontWeight: 600 }}>Book a free trial</h3>
              </div>

              {sent ? (
                <div className="flex flex-col items-center gap-4 py-10 text-center">
                  <div className="grid h-16 w-16 place-items-center rounded-full bg-pitch-50 text-pitch-500"><Check className="h-8 w-8" /></div>
                  <h4 className="text-xl font-bold text-ink">Thanks, {form.name || 'there'}!</h4>
                  <p className="max-w-sm text-sm text-ink/60">Your enquiry is in. Our admissions team will be in touch about {form.sport || 'your chosen program'} shortly.</p>
                  <a href={waLink(`Hi! I just submitted an enquiry. My name is ${form.name}.`)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-white transition hover:brightness-95">
                    Continue on WhatsApp
                  </a>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="grid gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium uppercase tracking-wide text-ink/50">Your name</span>
                    <input required value={form.name} onChange={update('name')} className={inputCls} placeholder="Parent or athlete name" />
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-xs font-medium uppercase tracking-wide text-ink/50">Phone</span>
                      <input required value={form.phone} onChange={update('phone')} className={inputCls} placeholder="+91…" inputMode="tel" />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="text-xs font-medium uppercase tracking-wide text-ink/50">Email</span>
                      <input type="email" value={form.email} onChange={update('email')} className={inputCls} placeholder="you@email.com" />
                    </label>
                  </div>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium uppercase tracking-wide text-ink/50">Interested in</span>
                    <select value={form.sport} onChange={update('sport')} className={inputCls}>
                      <option value="">Select a sport…</option>
                      {SPORTS.map((s) => <option key={s.slug} value={s.name}>{s.name}</option>)}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium uppercase tracking-wide text-ink/50">Message</span>
                    <textarea value={form.message} onChange={update('message')} rows={4} className={inputCls} placeholder="Child’s age, preferred timing, any questions…" />
                  </label>
                  <Button type="submit" className="mt-1 w-full justify-center"><Send className="h-4 w-4" /> Send enquiry</Button>
                  <p className="text-center text-xs text-ink/40">By enquiring you agree to be contacted about admissions.</p>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        {/* A look at who trains here */}
        <div className="mt-20">
          <SectionHeading eyebrow="Life at the academy" title="Who you’ll be joining" align="center" className="mx-auto" />
          <StaggerGroup className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { src: '/images/students/classroom.jpg', label: 'Our students', alt: 'DWPS students with their certificates' },
              { src: '/images/students/pe-class.jpg', label: 'PE sessions', alt: 'Students playing basketball on the school court' },
              { src: '/images/students/huddle.jpg', label: 'Team spirit', alt: 'The DWPS team lined up at an inter-school meet' },
              { src: '/images/students/sports-day.jpg', label: 'Sports day', alt: 'Athletics at a DWPS sports meet' },
            ].map((s, i) => (
              <StaggerItem key={s.src}>
                <ImageTile label={s.label} src={s.src} alt={s.alt} hue={148 + i * 3} index={i} aspect="aspect-[4/5]" />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  )
}
