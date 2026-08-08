import { Reveal } from '../motion/Parallax'

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  light = false,
  className = '',
}) {
  const alignCls = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'
  return (
    <Reveal className={`flex max-w-2xl flex-col gap-4 ${alignCls} ${className}`}>
      {eyebrow && (
        <span className={`eyebrow ${light ? 'text-volt' : ''}`}>
          <span className="h-px w-6 bg-current opacity-60" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-balance text-4xl font-semibold leading-[0.98] sm:text-5xl md:text-[3.4rem] ${
          light ? 'text-white' : 'text-ink'
        }`}
        style={{ fontWeight: 600 }}
      >
        {title}
      </h2>
      {intro && (
        <p className={`text-lg leading-relaxed ${light ? 'text-white/70' : 'text-ink/60'}`}>
          {intro}
        </p>
      )}
    </Reveal>
  )
}
