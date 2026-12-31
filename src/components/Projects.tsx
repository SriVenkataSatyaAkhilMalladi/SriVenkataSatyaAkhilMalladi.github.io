import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'
import { projects } from '../data/resume'
import { Reveal, Section, Tag, trackGlow } from './ui'

// Bento layout: first and fourth cards span wider on large screens
const spans = ['lg:col-span-4', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-4', 'lg:col-span-3', 'lg:col-span-3']

export default function Projects() {
  return (
    <Section id="work" eyebrow="selected work" title={<>Things I’ve <span className="text-gradient">built and shipped.</span></>}>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 0.08} className={spans[i] ?? 'lg:col-span-2'}>
            <motion.article
              onMouseMove={trackGlow}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="glow-card glass group flex h-full flex-col overflow-hidden rounded-3xl"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={p.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover opacity-60 saturate-[0.8] transition duration-700 group-hover:scale-105 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 font-mono text-[11px] text-zinc-200">{p.org}</span>
              </div>
              <div className="flex flex-1 flex-col p-6 pt-2">
                <h3 className="font-display text-xl font-semibold text-white">{p.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">{p.blurb}</p>
                <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-emerald-300">
                  <TrendingUp size={16} /> {p.impact}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
