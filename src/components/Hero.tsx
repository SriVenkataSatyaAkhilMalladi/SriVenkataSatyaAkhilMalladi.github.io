import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Download, MapPin } from 'lucide-react'
import { profile } from '../data/resume'
import { GitHubIcon, LinkedInIcon } from './ui'

function useTypewriter(words: string[]) {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[i % words.length]
    const done = !deleting && text === word
    const empty = deleting && text === ''
    const t = setTimeout(
      () => {
        if (done) return setDeleting(true)
        if (empty) {
          setDeleting(false)
          return setI((n) => n + 1)
        }
        setText(word.slice(0, text.length + (deleting ? -1 : 1)))
      },
      done ? 1800 : deleting ? 35 : 70,
    )
    return () => clearTimeout(t)
  }, [text, deleting, i, words])

  return text
}

function Avatar() {
  const [failed, setFailed] = useState(false)
  return (
    <div className="relative h-28 w-28 shrink-0 rounded-2xl bg-gradient-to-br from-cyan-400 via-violet-500 to-fuchsia-500 p-[2px]">
      {failed ? (
        <div className="grid h-full w-full place-items-center rounded-[14px] bg-zinc-950 font-display text-3xl font-bold">
          <span className="text-gradient">{profile.initials}</span>
        </div>
      ) : (
        <img src={profile.photo} alt={profile.shortName} onError={() => setFailed(true)} className="h-full w-full rounded-[14px] object-cover" />
      )}
      <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-zinc-950">
        <span className="h-3 w-3 animate-pulse rounded-full bg-emerald-400" />
      </span>
    </div>
  )
}


export default function Hero() {
  const role = useTypewriter(profile.roles)
  const fade = (d: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section id="top" className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-16 px-6 pb-20 pt-32 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <motion.a {...fade(0)} href="#experience" className="glass inline-flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-xs text-zinc-300 hover:text-white">
          <span className="rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-2 py-0.5 font-semibold text-zinc-950">NOW</span>
          Software Engineer III @ Spectrum · building GenAI tools
          <ArrowUpRight size={14} />
        </motion.a>

        <motion.h1 {...fade(0.1)} className="mt-8 font-display text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
          Hi, I’m Akhil.
          <br />
          <span className="text-gradient">I ship full-stack</span>
          <br />
          <span className="text-gradient">software end to end.</span>
        </motion.h1>

        <motion.p {...fade(0.2)} className="mt-6 h-7 font-mono text-base text-cyan-300 sm:text-lg">
          <span className="text-zinc-600">&gt; </span>
          {role}
          <span className="caret ml-0.5 inline-block h-5 w-2 translate-y-0.5 bg-cyan-300" />
        </motion.p>

        <motion.p {...fade(0.3)} className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">
          {profile.tagline}
        </motion.p>

        <motion.div {...fade(0.4)} className="mt-10 flex flex-wrap items-center gap-3">
          <a href="#work" className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3.5 font-medium text-zinc-950 shadow-lg shadow-cyan-500/20 transition hover:shadow-cyan-500/40">
            See my work
            <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a href={profile.resume} download className="glass inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-medium text-white transition hover:bg-white/10">
            <Download size={18} /> Résumé
          </a>
          <div className="ml-1 flex items-center gap-1">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-xl p-3 text-zinc-400 transition hover:bg-white/5 hover:text-white">
              <LinkedInIcon />
            </a>
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-xl p-3 text-zinc-400 transition hover:bg-white/5 hover:text-white">
                <GitHubIcon />
              </a>
            )}
          </div>
        </motion.div>
      </div>

      {/* Right: identity + live code card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, rotateX: 12 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
        transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative [perspective:1200px]"
      >
        <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-cyan-500/20 via-violet-500/10 to-transparent blur-2xl" />
        <div className="glass relative overflow-hidden rounded-3xl">
          <div className="flex items-center gap-4 border-b border-white/5 p-6">
            <Avatar />
            <div>
              <p className="font-display text-2xl font-semibold text-white">{profile.shortName}</p>
              <p className="text-sm text-zinc-400">{profile.title}</p>
              <p className="mt-1.5 flex items-center gap-1 text-xs text-zinc-500">
                <MapPin size={12} /> {profile.location} · Open to opportunities
              </p>
            </div>
          </div>


          <div className="grid grid-cols-3 divide-x divide-white/5 border-t border-white/5 text-center">
            {[
              ['Python', 'FastAPI · Flask'],
              ['React', 'TS · Redux'],
              ['Cloud', 'AWS · Azure'],
            ].map(([a, b]) => (
              <div key={a} className="px-2 py-4">
                <p className="font-display text-sm font-semibold text-white">{a}</p>
                <p className="mt-0.5 text-[11px] text-zinc-500">{b}</p>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="glass absolute -right-4 -top-10 hidden rounded-2xl px-4 py-3 sm:block"
        >
          <p className="font-mono text-[11px] text-zinc-500">uptime</p>
          <p className="font-display text-2xl font-bold text-gradient">99.9%</p>
        </motion.div>
      </motion.div>
    </section>
  )
}
