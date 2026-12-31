import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { experience } from '../data/resume'
import { Reveal, Section, Tag } from './ui'

export default function Experience() {
  const [idx, setIdx] = useState(0)
  const job = experience[idx]

  return (
    <Section id="experience" eyebrow="experience" title={<>Seven years, <span className="text-gradient">four industries.</span></>}>
      <Reveal>
        <div className="grid gap-8 md:grid-cols-[260px_1fr]">
          {/* Tabs */}
          <div className="relative flex gap-1 overflow-x-auto pb-2 md:flex-col md:overflow-visible md:border-l md:border-white/10 md:pb-0">
            {experience.map((j, i) => (
              <button
                key={j.company + j.period}
                onClick={() => setIdx(i)}
                className={`relative shrink-0 rounded-xl px-4 py-3 text-left transition-colors md:rounded-l-none md:rounded-r-xl ${
                  i === idx ? 'text-white' : 'text-zinc-500 hover:bg-white/[0.03] hover:text-zinc-200'
                }`}
              >
                {i === idx && (
                  <motion.span layoutId="exp-active" className="absolute inset-0 -z-10 rounded-xl bg-white/[0.06] md:rounded-l-none md:rounded-r-xl" transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}>
                    <span className="absolute -left-px top-2 bottom-2 hidden w-[2px] rounded-full bg-gradient-to-b from-cyan-400 to-violet-500 md:block" />
                  </motion.span>
                )}
                <span className="block font-medium">{j.company}</span>
                <span className="block font-mono text-[11px] text-zinc-500">{j.period.replace(' – ', ' → ')}</span>
              </button>
            ))}
          </div>

          {/* Detail */}
          <div className="glass relative min-h-[420px] overflow-hidden rounded-3xl p-7 md:p-9">
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {job.role} <span className="text-gradient">@ {job.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-zinc-500">{job.location}</span>
                </div>
                <p className="mt-1 font-mono text-sm text-cyan-300/80">{job.period}</p>

                <ul className="mt-7 space-y-4">
                  {job.highlights.map((h, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.06 }}
                      className="flex gap-3 leading-relaxed text-zinc-300"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gradient-to-br from-cyan-400 to-violet-500" />
                      {h}
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-2">
                  {job.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
