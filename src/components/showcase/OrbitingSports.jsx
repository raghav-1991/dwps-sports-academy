import SportIcon from '../ui/SportIcon'

/**
 * OrbitingSports — the "Orbiting Circles With Globe" pattern.
 * A rotating wireframe globe at the centre with sport chips orbiting
 * on two concentric rings (opposite directions). Uses the `orbit`
 * keyframe defined in tailwind.config.js.
 */
function Orbit({ radius, duration, reverse = false, children, delay = 0 }) {
  const angleStep = 360 / children.length
  return (
    <>
      {/* ring guide */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-pitch-500/15"
        style={{ width: radius * 2, height: radius * 2 }}
      />
      {children.map((child, i) => (
        <div
          key={i}
          className="absolute left-1/2 top-1/2 h-0 w-0 animate-orbit"
          style={{
            '--radius': radius,
            '--angle': i * angleStep,
            '--duration': duration,
            animationDirection: reverse ? 'reverse' : 'normal',
            animationDelay: `${delay}s`,
          }}
        >
          <div className="-translate-x-1/2 -translate-y-1/2">{child}</div>
        </div>
      ))}
    </>
  )
}

function Chip({ icon, label }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="grid h-14 w-14 place-items-center rounded-2xl border border-pitch-500/15 bg-white text-pitch-600 shadow-[0_8px_24px_-12px_rgba(0,99,53,0.5)]">
        <SportIcon name={icon} className="h-7 w-7" />
      </div>
      <span className="font-mono text-[10px] uppercase tracking-wider text-ink/50">{label}</span>
    </div>
  )
}

export default function OrbitingSports({ className = '' }) {
  return (
    <div className={`relative mx-auto aspect-square w-full max-w-[520px] ${className}`}>
      {/* Central globe */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative grid h-40 w-40 place-items-center">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-pitch-500 to-pitch-700 shadow-[0_30px_60px_-20px_rgba(0,99,53,0.7)]" />
          {/* meridians */}
          <div className="absolute inset-0 overflow-hidden rounded-full">
            <div className="animate-spin-slow absolute inset-0">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="absolute inset-y-0 left-1/2 -translate-x-1/2 rounded-[50%] border-x border-white/25"
                  style={{ width: `${18 + i * 30}px` }}
                />
              ))}
              <div className="absolute left-1/2 top-1/2 h-px w-full -translate-x-1/2 -translate-y-1/2 bg-white/20" />
              <div className="absolute left-1/2 top-[30%] h-px w-full -translate-x-1/2 bg-white/15" />
              <div className="absolute left-1/2 top-[70%] h-px w-full -translate-x-1/2 bg-white/15" />
            </div>
          </div>
          <div className="relative text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-volt">Delhi</p>
            <p className="text-lg font-semibold leading-none text-white" style={{ fontWeight: 600 }}>DWPS</p>
          </div>
        </div>
      </div>

      {/* Inner ring */}
      <Orbit radius={130} duration={26}>
        <Chip icon="football" label="Football" />
        <Chip icon="basketball" label="Basketball" />
      </Orbit>

      {/* Outer ring */}
      <Orbit radius={220} duration={40} reverse delay={-4}>
        <Chip icon="cricket" label="Cricket" />
        <Chip icon="fitness" label="Fitness" />
        <div className="grid h-12 w-12 place-items-center rounded-full border border-medal/30 bg-medal/10 font-mono text-[13px] font-bold text-medal">47<span className="ml-px text-[8px]">★</span></div>
      </Orbit>
    </div>
  )
}
