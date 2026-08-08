import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube, Twitter, ArrowUpRight } from 'lucide-react'
import { SITE, SPORTS, waLink } from '../../data/academy'
import Marquee from '../showcase/Marquee'
import Logo from '../ui/Logo'

const columns = [
  {
    title: 'Programs',
    links: SPORTS.map((s) => ({ to: `/sports/${s.slug}`, label: s.name })),
  },
  {
    title: 'Academy',
    links: [
      { to: '/about', label: 'About us' },
      { to: '/coaches', label: 'Coaching team' },
      { to: '/facilities', label: 'Facilities' },
      { to: '/achievements', label: 'Achievements' },
    ],
  },
  {
    title: 'Info',
    links: [
      { to: '/timings', label: 'Batch timings' },
      { to: '/gallery', label: 'Gallery' },
      { to: '/news', label: 'News & events' },
      { to: '/faqs', label: 'FAQs' },
    ],
  },
]

const socialIcons = { instagram: Instagram, facebook: Facebook, youtube: Youtube, twitter: Twitter }

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-pitch-800 text-white">
      {/* keyword marquee band */}
      <div className="pitch-line border-y border-white/10 bg-pitch-700 py-4">
        <Marquee duration="30s">
          {['Football', 'Cricket', 'Basketball', 'Fitness', 'Discipline', 'Teamwork', 'Excellence'].map((w, i) => (
            <span key={i} className="flex items-center gap-6 font-display text-2xl font-semibold uppercase tracking-tight text-white/80" style={{ fontWeight: 600 }}>
              {w} <span className="text-volt">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo imgClass="h-14 sm:h-16" className="px-4 py-3" />
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-volt">Sports Academy</p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
            The official sports academy of Delhi World Public School. Certified coaching across football, cricket, basketball and conditioning — built around every child’s growth.
          </p>
          <div className="mt-6 space-y-3 text-sm text-white/70">
            <a href={`https://maps.google.com/?q=${encodeURIComponent(SITE.mapQuery)}`} target="_blank" rel="noreferrer" className="flex items-start gap-3 hover:text-white">
              <MapPin className="mt-0.5 h-4 w-4 text-volt" /> {SITE.address}
            </a>
            <a href={SITE.phoneHref} className="flex items-center gap-3 hover:text-white">
              <Phone className="h-4 w-4 text-volt" /> {SITE.phone}
            </a>
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 hover:text-white">
              <Mail className="h-4 w-4 text-volt" /> {SITE.email}
            </a>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-volt">{col.title}</h4>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-white/65 transition hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container-x flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 sm:flex-row">
        <p className="text-xs text-white/50">© {new Date().getFullYear()} {SITE.fullName}. All rights reserved.</p>
        <div className="flex items-center gap-3">
          {Object.entries(SITE.socials).map(([key, url]) => {
            const Icon = socialIcons[key]
            return (
              <a key={key} href={url} target="_blank" rel="noreferrer" aria-label={key} className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white/70 transition hover:bg-volt hover:text-pitch-800">
                <Icon className="h-4 w-4" />
              </a>
            )
          })}
          <a href={waLink()} target="_blank" rel="noreferrer" className="ml-1 inline-flex items-center gap-1 rounded-full bg-volt px-4 py-2 text-xs font-semibold text-pitch-800 transition hover:brightness-95">
            WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
