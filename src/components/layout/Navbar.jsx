import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, Phone } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { SPORTS } from '../../data/academy'
import { useEnquiry } from '../ui/Enquiry'
import Button from '../ui/Button'
import Logo from '../ui/Logo'

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/sports', label: 'Sports', children: SPORTS.map((s) => ({ to: `/sports/${s.slug}`, label: s.name })) },
  { to: '/coaches', label: 'Coaches' },
  { to: '/timings', label: 'Timings' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/news', label: 'News' },
  { to: '/faqs', label: 'FAQs' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [sportsOpen, setSportsOpen] = useState(false)
  const location = useLocation()
  const { openEnquiry } = useEnquiry()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setSportsOpen(false)
  }, [location.pathname])

  return (
    // Transparent over the dark hero every route opens with; once stuck it
    // fills with the theme green. Menu text is white in both states, so the
    // links never need to re-colour as the bar changes.
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-pitch-500/95 shadow-[0_10px_30px_-12px_rgba(0,99,53,0.5)] backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex h-[88px] items-center justify-between">
        <Logo />

        {/* Desktop nav */}
        <ul className="hidden items-center gap-0.5 xl:flex">
          {NAV.map((item) => (
            <li key={item.to} className="relative">
              {item.children ? (
                <div className="group">
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `flex items-center gap-1 rounded-full px-2 py-2 text-sm font-medium transition ${
                        isActive ? 'text-volt-light' : 'text-white/80 hover:text-white'
                      }`
                    }
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" />
                  </NavLink>
                  <div className="invisible absolute left-0 top-full w-52 translate-y-2 rounded-2xl border border-ink/5 bg-white p-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {item.children.map((c) => (
                      <NavLink
                        key={c.to}
                        to={c.to}
                        className="block rounded-xl px-3 py-2 text-sm text-ink/70 transition hover:bg-pitch-50 hover:text-pitch-600"
                      >
                        {c.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-full px-2 py-2 text-sm font-medium transition ${
                      isActive ? 'text-volt-light' : 'text-white/80 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 xl:flex">
          {/* volt, not primary — primary is pitch-500, the same green the bar
              turns when stuck, so the button would disappear into it */}
          <Button size="sm" variant="volt" onClick={() => openEnquiry()}>Enquire now</Button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="grid h-10 w-10 place-items-center rounded-xl text-white xl:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden bg-pitch-500 xl:hidden"
          >
            <ul className="container-x flex flex-col gap-1 py-4">
              {NAV.map((item) => (
                <li key={item.to}>
                  {item.children ? (
                    <>
                      <button
                        onClick={() => setSportsOpen((s) => !s)}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-[15px] font-medium text-white/85"
                      >
                        {item.label}
                        <ChevronDown className={`h-4 w-4 transition ${sportsOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {sportsOpen && (
                        <div className="ml-3 flex flex-col border-l border-white/20 pl-3">
                          <NavLink to="/sports" className="rounded-lg px-3 py-2 text-sm text-white/70">All sports</NavLink>
                          {item.children.map((c) => (
                            <NavLink key={c.to} to={c.to} className="rounded-lg px-3 py-2 text-sm text-white/70">{c.label}</NavLink>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `block rounded-xl px-3 py-3 text-[15px] font-medium ${isActive ? 'bg-white/10 text-volt-light' : 'text-white/85'}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
              <li className="mt-2 flex gap-2">
                <Button className="flex-1" variant="volt" onClick={() => openEnquiry()}>Enquire now</Button>
                <Button
                  variant="outline"
                  href="tel:+919810012345"
                  aria-label="Call the academy"
                  className="border-white/30 text-white hover:border-white/50 hover:bg-white/10"
                >
                  <Phone className="h-4 w-4" />
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
