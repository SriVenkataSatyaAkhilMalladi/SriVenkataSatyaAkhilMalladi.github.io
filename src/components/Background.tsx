import { useEffect, useRef } from 'react'

export default function Background() {
  const spot = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const move = (e: PointerEvent) => {
      spot.current?.style.setProperty('transform', `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="aurora absolute -left-40 -top-40 h-[42rem] w-[42rem] rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="aurora absolute -right-40 top-20 h-[38rem] w-[38rem] rounded-full bg-violet-600/20 blur-[120px] [animation-delay:-6s]" />
      <div className="aurora absolute bottom-[-20rem] left-1/3 h-[36rem] w-[36rem] rounded-full bg-fuchsia-600/10 blur-[120px] [animation-delay:-12s]" />
      <div className="grid-bg absolute inset-0" />
      <div
        ref={spot}
        className="absolute left-0 top-0 hidden h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.08),transparent_60%)] transition-transform duration-300 ease-out md:block"
      />
      {/* film grain */}
      <div className="absolute inset-0 opacity-[0.035] [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>')]" />
    </div>
  )
}
