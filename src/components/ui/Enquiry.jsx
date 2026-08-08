import { createContext, useContext, useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Send, Check } from 'lucide-react'
import { SPORTS, SITE, waLink } from '../../data/academy'

const EnquiryContext = createContext(null)
export const useEnquiry = () => useContext(EnquiryContext)

export function EnquiryProvider({ children }) {
  const [open, setOpen] = useState(false)
  const [preset, setPreset] = useState('')

  const openEnquiry = (sport = '') => {
    setPreset(sport)
    setOpen(true)
  }

  return (
    <EnquiryContext.Provider value={{ openEnquiry }}>
      {children}
      <EnquiryModal open={open} onClose={() => setOpen(false)} preset={preset} />
    </EnquiryContext.Provider>
  )
}

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wide text-ink/50">{label}</span>
      {children}
    </label>
  )
}

const inputCls =
  'w-full rounded-xl border border-ink/10 bg-mist/60 px-4 py-3 text-sm text-ink outline-none transition focus:border-pitch-500 focus:bg-white'

function EnquiryModal({ open, onClose, preset }) {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', sport: preset, message: '' })

  // keep sport in sync when opened from a specific sport page
  useEffect(() => {
    if (open) setForm((f) => ({ ...f, sport: preset }))
    if (!open) setSent(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, preset])

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
    // In production this posts to the CMS/CRM. We also offer a WhatsApp handoff.
  }

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
            initial={{ y: 30, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 20, scale: 0.98, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          >
            <div className="pitch-line bg-pitch-500 px-7 py-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-volt">Enquire now</p>
                  <h3 className="mt-1 text-2xl font-semibold text-white" style={{ fontWeight: 600 }}>
                    Book a free trial
                  </h3>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
                  aria-label="Close enquiry form"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {sent ? (
              <div className="flex flex-col items-center gap-4 px-7 py-12 text-center">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-pitch-50 text-pitch-500">
                  <Check className="h-8 w-8" />
                </div>
                <h4 className="text-xl font-bold text-ink">Enquiry received</h4>
                <p className="max-w-sm text-sm text-ink/60">
                  Thanks, {form.name || 'there'}! Our admissions team will reach out about {form.sport || 'your chosen program'} shortly. Prefer to chat right now?
                </p>
                <a
                  href={waLink(`Hi! I just enquired about ${form.sport || 'the academy'}. My name is ${form.name}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-white transition hover:brightness-95"
                >
                  Continue on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={submit} className="grid gap-4 px-7 py-6">
                <Field label="Child / athlete name">
                  <input required value={form.name} onChange={update('name')} className={inputCls} placeholder="e.g. Aarav Sharma" />
                </Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Phone">
                    <input required value={form.phone} onChange={update('phone')} className={inputCls} placeholder="+91…" inputMode="tel" />
                  </Field>
                  <Field label="Sport">
                    <select value={form.sport} onChange={update('sport')} className={inputCls}>
                      <option value="">Select…</option>
                      {SPORTS.map((s) => (
                        <option key={s.slug} value={s.name}>{s.name}</option>
                      ))}
                    </select>
                  </Field>
                </div>
                <Field label="Message (optional)">
                  <textarea value={form.message} onChange={update('message')} rows={3} className={inputCls} placeholder="Age, preferred timing, any questions…" />
                </Field>
                <button
                  type="submit"
                  className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-pitch-500 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-pitch-600"
                >
                  <Send className="h-4 w-4" /> Send enquiry
                </button>
                <p className="text-center text-xs text-ink/40">
                  Or call <a href={SITE.phoneHref} className="text-pitch-600 underline">{SITE.phone}</a>
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
