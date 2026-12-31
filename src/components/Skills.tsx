import { Bot, Cloud, CloudCog, Code, Database, Layout, Server, ShieldCheck, Sparkles, Wand2 } from 'lucide-react'
import { marquee, skillGroups } from '../data/resume'
import { Reveal, Section, trackGlow } from './ui'

const icons: Record<string, typeof Code> = {
  code: Code, layout: Layout, server: Server, cloud: Cloud, cloudcog: CloudCog,
  database: Database, sparkles: Sparkles, bot: Bot, wand: Wand2, shield: ShieldCheck,
}

function Marquee() {
  const row = [...marquee, ...marquee]
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className="marquee flex w-max gap-4">
        {row.map((t, i) => (
          <div key={i} className="glass flex items-center gap-3 rounded-2xl px-5 py-3.5">
            <img src={t.icon} alt="" loading="lazy" className={`h-7 w-7 ${t.invert ? 'invert' : ''}`} />
            <span className="whitespace-nowrap text-sm text-zinc-300">{t.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <Section id="skills" eyebrow="toolkit" title={<>The <span className="text-gradient">stack</span> I reach for.</>}>
      <Reveal>
        <Marquee />
      </Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = icons[g.icon] ?? Code
          // a lone last card spans the full row on large screens
          const span = i === skillGroups.length - 1 && skillGroups.length % 3 === 1 ? 'lg:col-span-3' : ''
          return (
            <Reveal key={g.name} delay={(i % 3) * 0.08} className={span}>
              <div onMouseMove={trackGlow} className="glow-card glass h-full rounded-3xl p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-violet-500/20 text-cyan-300">
                    <Icon size={20} />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">{g.name}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span key={s} className="rounded-lg bg-white/[0.04] px-2.5 py-1.5 text-[13px] text-zinc-300 ring-1 ring-white/5 transition hover:bg-cyan-400/10 hover:text-cyan-200 hover:ring-cyan-400/30">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
