import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { asset } from '../api'
import { usePortfolio } from '../data'
import Particles from './Particles'
import Socials from './Socials'

function Headline({ items }) {
  const [i, setI] = useState(0)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced || items.length < 2) return
    const timer = setInterval(() => setI((n) => (n + 1) % items.length), 2800)
    return () => clearInterval(timer)
  }, [items.length, reduced])
  if (!items.length) return null
  if (reduced) return <p className="mt-5 text-xl text-accent">{items.join(' · ')}</p>
  return (
    <p className="mt-5 h-8 text-xl font-medium text-accent sm:text-2xl">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          className="block"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
        >
          {items[i]}
        </motion.span>
      </AnimatePresence>
    </p>
  )
}

/** The profile as an API response, built from the live CMS data. */
function ResponsePanel() {
  const { settings, experiences, projects } = usePortfolio()
  const job = experiences.find((e) => e.current)
  const rows = Object.entries({
    name: settings.name,
    location: settings.location,
    currently: job && [job.title, job.organization].filter(Boolean).join(' @ '),
    projects: projects.slice(0, 4).map((p) => p.title),
  }).filter(([, v]) => v?.length)

  return (
    <div className="card overflow-hidden bg-panel/85 font-mono text-sm shadow-2xl shadow-black/50">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span><span className="text-accent">GET</span> /api/portfolio</span>
        <span className="text-emerald-400">200 OK</span>
      </div>
      <div className="p-5 leading-7">
        <div className="text-dim">{'{'}</div>
        {rows.map(([key, value], i) => (
          <motion.div
            key={key}
            className="pl-9 -indent-4 wrap-anywhere"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.18 }}
          >
            <span className="text-accent">{key}</span><span className="text-dim">: </span>
            <span className="text-slate-200">{Array.isArray(value) ? `[${value.map((v) => `"${v}"`).join(', ')}]` : `"${value}"`}</span>
            {i < rows.length - 1 && <span className="text-dim">,</span>}
          </motion.div>
        ))}
        <div className="text-dim">{'}'}</div>
      </div>
    </div>
  )
}

export default function Hero() {
  const { settings: s } = usePortfolio()
  return (
    <section className="hero-glow relative isolate -mt-18 pt-18">
      <Particles />
      <div className="wrap grid min-h-[calc(100dvh-4.5rem)] items-center gap-12 py-16 lg:grid-cols-[1.15fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          {s.photo && <img src={asset(s.photo)} alt={s.name} className="mb-6 size-24 rounded-full border-2 border-accent object-cover" />}
          <h1 className="text-5xl leading-[1.04] font-bold tracking-tight sm:text-6xl lg:text-7xl">{s.name}</h1>
          <p className="mt-5 text-lg text-slate-200">{s.role}</p>
          <Headline items={s.headlines} />
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-soft">{s.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/#contact" className="btn btn-solid">Get in touch <ArrowRight className="size-4" /></Link>
            {s.resumeUrl
              ? <a href={asset(s.resumeUrl)} target="_blank" rel="noreferrer" className="btn btn-line">Download resume <Download className="size-4" /></a>
              : <Link to="/projects" className="btn btn-line">See projects</Link>}
          </div>
          <div className="mt-8"><Socials /></div>
        </motion.div>
        <ResponsePanel />
      </div>
    </section>
  )
}
