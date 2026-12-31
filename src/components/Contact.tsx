import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { profile } from '../data/resume'
import { GitHubIcon, LinkedInIcon, Reveal } from './ui'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(profile.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 pb-12 pt-24 md:pt-32">
      <Reveal>
        <div className="glass relative overflow-hidden rounded-[2rem] px-6 py-16 text-center md:px-16 md:py-24">
          <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan-500/30 via-violet-500/30 to-fuchsia-500/30 blur-3xl" />
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300/80">
            <span className="text-zinc-600">// </span>contact
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-white md:text-6xl">
            Let’s build something <span className="text-gradient">worth using.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-zinc-400">
            Open to full-stack, data and GenAI engineering roles. The fastest way to reach me is email.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3.5 font-medium text-zinc-950 shadow-lg shadow-cyan-500/20 transition hover:shadow-cyan-500/40">
              <Mail size={18} /> Say hello
              <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <button onClick={copy} className="glass inline-flex items-center gap-2 rounded-xl px-5 py-3.5 font-mono text-sm text-zinc-200 transition hover:bg-white/10">
              {copied ? <Check size={16} className="text-emerald-300" /> : <Copy size={16} />}
              {copied ? 'Copied!' : profile.email}
            </button>
          </div>

          <div className="mt-8 flex justify-center gap-2">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="glass inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm text-zinc-300 hover:text-white">
              <LinkedInIcon className="h-4 w-4" /> LinkedIn
            </a>
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noreferrer" className="glass inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm text-zinc-300 hover:text-white">
                <GitHubIcon className="h-4 w-4" /> GitHub
              </a>
            )}
          </div>
        </div>
      </Reveal>

      <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-8 text-sm text-zinc-500 sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="font-mono text-xs">Built with React · TypeScript · Tailwind · Framer Motion</p>
      </footer>
    </section>
  )
}
