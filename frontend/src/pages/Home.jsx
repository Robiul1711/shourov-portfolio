import { ArrowRight, Cloud, Code, Database, Layout, Palette, Server, Smartphone, Workflow } from 'lucide-react'
import { Link } from 'react-router-dom'
import Contact from '../components/Contact'
import Hero from '../components/Hero'
import ProjectCard from '../components/ProjectCard'
import Reveal from '../components/Reveal'
import { usePageTitle, usePortfolio } from '../data'

const ICONS = { code: Code, server: Server, database: Database, layout: Layout, smartphone: Smartphone, workflow: Workflow, palette: Palette, cloud: Cloud }
const H2 = 'text-4xl font-bold tracking-tight sm:text-5xl'

function About() {
  const { settings: s, services } = usePortfolio()
  return (
    <section id="about" className="border-t border-line bg-panel/40 py-24">
      <div className="wrap">
        <Reveal className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <h2 className={H2}>{s.aboutTitle || 'About'}</h2>
          <p className="text-lg leading-relaxed whitespace-pre-line text-soft">{s.about}</p>
        </Reveal>
        {s.stats.length > 0 && (
          <Reveal>
            <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-y border-line py-10 lg:grid-cols-4">
              {s.stats.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse justify-end gap-1">
                  <dt className="text-soft">{label}</dt>
                  <dd className="font-display text-5xl font-bold text-accent">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
        {services.length > 0 && (
          <div className="mt-16 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {services.map((item, i) => {
              const Icon = ICONS[item.icon] ?? Code
              return (
                <Reveal key={item._id} delay={(i % 2) * 0.08} className="flex gap-5">
                  <Icon className="mt-1 size-6 shrink-0 text-accent" />
                  <div>
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-soft">{item.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

function Skills() {
  const { skills } = usePortfolio()
  if (!skills.length) return null
  const groups = Object.entries(Object.groupBy(skills, (s) => s.category || 'Other'))
  return (
    <section id="skills" className="wrap py-24">
      <Reveal><h2 className={H2}>Technical stack</h2></Reveal>
      <div className="mt-12 divide-y divide-line border-y border-line">
        {groups.map(([category, items]) => (
          <Reveal key={category} className="grid gap-4 py-7 md:grid-cols-[14rem_1fr]">
            <h3 className="text-xl font-semibold">{category}</h3>
            <ul className="flex flex-wrap gap-2.5">
              {items.map((s) => (
                <li key={s._id} className="rounded-lg border border-line bg-panel px-3.5 py-2 text-slate-200">
                  {s.name}
                  {s.level > 0 && <span className="ml-2 font-mono text-sm text-accent">{s.level}%</span>}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Work() {
  const { projects } = usePortfolio()
  if (!projects.length) return null
  // Featured first; the sort is stable, so the admin's order is kept inside each half
  const shown = [...projects].sort((a, b) => b.featured - a.featured).slice(0, 4)
  return (
    <section id="projects" className="border-y border-line bg-panel/40 py-24">
      <div className="wrap">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className={H2}>Selected projects</h2>
          <Link to="/projects" className="btn btn-line">All projects <ArrowRight className="size-4" /></Link>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {shown.map((p, i) => <Reveal key={p._id} delay={(i % 2) * 0.08}><ProjectCard project={p} /></Reveal>)}
        </div>
      </div>
    </section>
  )
}

function Timeline({ items }) {
  return (
    <ol className="relative space-y-12 border-l border-line pl-8">
      {items.map((e) => (
        <li key={e._id} className="relative">
          <span className={`absolute top-2 -left-[38px] size-3 rounded-full border-2 border-accent ${e.current ? 'bg-accent shadow-[0_0_14px_var(--accent)]' : 'bg-ink'}`} />
          <Reveal>
            <h3 className="text-2xl font-semibold">{e.title}</h3>
            <p className="mt-1 text-accent">{[e.organization, e.location].filter(Boolean).join(', ')}</p>
            {e.period && <p className="mt-1 font-mono text-sm text-dim">{e.period}</p>}
            {e.description && <p className="mt-4 leading-relaxed whitespace-pre-line text-soft">{e.description}</p>}
            {e.highlights.length > 0 && (
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-soft marker:text-accent">
                {e.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            )}
            {e.tags.length > 0 && <p className="mt-4 font-mono text-sm text-dim">{e.tags.join(' · ')}</p>}
          </Reveal>
        </li>
      ))}
    </ol>
  )
}

function Experience() {
  const { experiences } = usePortfolio()
  if (!experiences.length) return null
  const work = experiences.filter((e) => e.type === 'work')
  const learning = experiences.filter((e) => e.type !== 'work')
  return (
    <section id="experience" className="wrap grid gap-16 border-b border-line py-24 lg:grid-cols-[1.5fr_1fr]">
      {work.length > 0 && <div><h2 className={`${H2} mb-12`}>Experience</h2><Timeline items={work} /></div>}
      {learning.length > 0 && <div><h2 className={`${H2} mb-12`}>Education</h2><Timeline items={learning} /></div>}
    </section>
  )
}

export default function Home() {
  usePageTitle()
  return <main><Hero /><About /><Skills /><Work /><Experience /><Contact /></main>
}
