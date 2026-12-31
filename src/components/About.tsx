import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education, profile, stats } from '../data/resume'
import { Reveal, Section, trackGlow } from './ui'

function Counter({ value, suffix, decimals = 0 }: { value: number; suffix: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 1.6, ease: 'easeOut', onUpdate: setN })
    return () => c.stop()
  }, [inView, value])
  return (
    <span ref={ref}>
      {n.toFixed(decimals)}
      {suffix}
    </span>
  )
}

export default function About() {
  return (
    <Section id="about" eyebrow="about" title={<>Engineer who talks to <span className="text-gradient">the people using it.</span></>}>
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-zinc-400">
          {profile.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Reveal>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div onMouseMove={trackGlow} className="glow-card glass h-full rounded-2xl p-5">
                  <p className="font-display text-4xl font-bold text-white">
                    <Counter value={s.value} suffix={s.suffix} decimals={s.decimals} />
                  </p>
                  <p className="mt-1 text-sm text-zinc-500">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
          {education.map((e, i) => (
            <Reveal key={e.school} delay={0.3 + i * 0.08}>
              <div onMouseMove={trackGlow} className="glow-card glass flex gap-4 rounded-2xl p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-500/15 text-violet-300">
                  <GraduationCap size={20} />
                </span>
                <div>
                  <p className="font-medium text-white">{e.degree}</p>
                  <p className="text-sm text-zinc-400">{e.school} · {e.place}</p>
                  <p className="mt-1 font-mono text-xs text-zinc-500">{e.period}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
