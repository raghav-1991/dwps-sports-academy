import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ParallaxLayer } from '../motion/Parallax'

/**
 * PageHero — the standard interior-page banner. A photographic backdrop
 * under a dark pitch wash, with the field-line motif, a big display
 * title and a breadcrumb.
 *
 * @param {string} image  banner photo (from /public/images/banners)
 */
export default function PageHero({ eyebrow, title, intro, crumb, image }) {
  return (
    <section className="relative overflow-hidden bg-pitch-800 pb-16 pt-32 text-white sm:pb-20 sm:pt-36">
      {/* photographic backdrop — drifts slightly slower than the page */}
      {image && (
        <ParallaxLayer distance={-40} className="pointer-events-none absolute inset-0">
          {/* oversized so the parallax drift never exposes an edge */}
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[130%] w-full -translate-x-1/2 -translate-y-1/2 object-cover"
          />
        </ParallaxLayer>
      )}

      {/* Dark transparent wash — heaviest on the left where the display type
          sits (~7% of the photo shows through there), easing to ~45% on the
          right so the photography still reads. Keeps interior pages on the
          pitch-green identity without flattening them to a solid block. */}
      {image && (
        <>
          {/* heavier on mobile, where the copy spans the full width and so
              runs into the lighter right-hand side of the gradient */}
          <div className="absolute inset-0 bg-pitch-900/60 sm:bg-pitch-900/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-pitch-900/90 via-pitch-900/70 to-pitch-900/35" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-pitch-800 to-transparent" />
        </>
      )}

      {/* parallax field lines */}
      <ParallaxLayer distance={-60} className="pointer-events-none absolute inset-0" >
        <div className="absolute inset-0 opacity-[0.07]">
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white" />
          <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white" />
          <div className="absolute left-1/2 top-1/2 h-1 w-full -translate-y-1/2 bg-white/40" />
        </div>
      </ParallaxLayer>
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-volt/10 blur-3xl" />

      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <nav className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
            <Link to="/" className="hover:text-volt">Home</Link>
            <span>/</span>
            <span className="text-volt">{crumb || title}</span>
          </nav>
          {eyebrow && <p className="eyebrow text-volt">{eyebrow}</p>}
          <h1 className="mt-3 max-w-3xl text-balance text-5xl font-900 leading-[0.95] sm:text-6xl md:text-7xl" style={{ fontWeight: 900 }}>
            {title}
          </h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">{intro}</p>}
        </motion.div>
      </div>
    </section>
  )
}
