import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-pitch-800 text-white">
      <div className="absolute inset-0 bg-grid-pitch opacity-10" />
      <div className="container-x relative text-center">
        <p className="font-display text-[28vw] font-900 leading-none text-white/5 sm:text-[220px]" style={{ fontWeight: 900 }}>404</p>
        <div className="-mt-[14vw] sm:-mt-40">
          <p className="eyebrow justify-center text-volt">Off the pitch</p>
          <h1 className="mt-3 text-4xl font-900 sm:text-5xl" style={{ fontWeight: 900 }}>This page ran out of bounds</h1>
          <p className="mx-auto mt-4 max-w-md text-white/60">The page you’re looking for doesn’t exist or has moved. Let’s get you back in the game.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button variant="volt" to="/" arrow>Back to home</Button>
            <Button variant="outline" to="/sports" className="border-white/25 text-white hover:bg-white/10">Browse sports</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
