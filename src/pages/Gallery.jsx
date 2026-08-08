import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import PageHero from '../components/layout/PageHero'
import ImageTile from '../components/ui/ImageTile'
import { Parallax } from '../components/motion/Parallax'
import { GALLERY, GALLERY_CATEGORIES, BANNERS } from '../data/academy'

export default function Gallery() {
  const [cat, setCat] = useState('All')
  const [lightbox, setLightbox] = useState(null)
  const items = cat === 'All' ? GALLERY : GALLERY.filter((g) => g.category === cat)

  return (
    <>
      <PageHero
        image={BANNERS.gallery}
        eyebrow="Gallery"
        title="Life at the academy"
        crumb="Gallery"
        intro="Training, matches, events and tournaments — moments from across our programs. Filter by category to explore."
      />

      <section className="container-x py-24">
        <div className="mb-10 flex flex-wrap gap-2">
          {GALLERY_CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                cat === c ? 'bg-pitch-500 text-white' : 'bg-mist text-ink/60 hover:bg-pitch-50 hover:text-pitch-600'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
          <AnimatePresence>
            {items.map((g, i) => (
              <motion.button
                key={g.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                onClick={() => setLightbox(g)}
                className="block w-full break-inside-avoid overflow-hidden rounded-2xl focus-visible:outline-2"
                aria-label={`View ${g.title}`}
              >
                <ImageTile
                  label={g.title}
                  src={g.image}
                  hue={g.hue}
                  index={i}
                  aspect={i % 3 === 0 ? 'aspect-[3/4]' : i % 3 === 1 ? 'aspect-square' : 'aspect-[4/3]'}
                  className="transition duration-300 hover:brightness-110"
                />
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[110] flex items-center justify-center p-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <div className="absolute inset-0 bg-ink/80 backdrop-blur-sm" />
            <motion.div
              className="relative w-full max-w-3xl"
              initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
            >
              <ImageTile label={lightbox.title} src={lightbox.image} hue={lightbox.hue} aspect="aspect-[16/10]" loading="eager" />
              <div className="mt-4 flex items-center justify-between text-white">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-volt">{lightbox.category}</p>
                  <p className="text-lg font-semibold">{lightbox.title}</p>
                </div>
                <button onClick={() => setLightbox(null)} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:bg-white/20" aria-label="Close">
                  <X className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
