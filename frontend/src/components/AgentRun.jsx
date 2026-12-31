import { useInView, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AGENTS } from '../content'
import { usePortfolio } from '../data'

const middle = (i, n) => ((i + 0.5) / n) * 100

/** Lines between two columns; the one for the current step carries the signal. */
function Wires({ count, step, fan }) {
  const paths = fan ? Array.from({ length: count }, (_, i) => `M0 50C55 50 45 ${middle(i, count)} 100 ${middle(i, count)}`) : ['M0 50H100']
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="hidden h-full w-full md:block">
      {paths.map((d, i) => {
        const on = !fan || i === step
        return (
          <g key={d}>
            <path d={d} stroke={on ? 'color-mix(in srgb, var(--accent) 55%, transparent)' : 'var(--color-line)'} vectorEffect="non-scaling-stroke" />
            {on && <path d={d} stroke="var(--accent)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" className="packets" />}
          </g>
        )
      })}
    </svg>
  )
}

/** Plays through how a real agent from the projects handles one request. */
export default function AgentRun() {
  const { projects } = usePortfolio()
  const agents = AGENTS.map((a) => ({ ...a, project: projects.find((p) => p.slug === a.slug) })).filter((a) => a.project)
  const [picked, setPicked] = useState(0)
  const [step, setStep] = useState(0)
  const ref = useRef(null)
  const visible = useInView(ref, { margin: '-15% 0px' })
  const reduced = useReducedMotion()
  const agent = agents[picked] ?? agents[0]
  const count = agent?.steps.length ?? 0

  useEffect(() => {
    if (!visible || reduced || !count) return
    const timer = setInterval(() => setStep((s) => (s + 1) % count), 1600)
    return () => clearInterval(timer)
  }, [visible, reduced, count, picked])

  if (!agent) return null
  return (
    <div ref={ref}>
      <div role="group" aria-label="Choose an agent" className="flex flex-wrap gap-2">
        {agents.map((a, i) => (
          <button
            key={a.slug}
            aria-pressed={a === agent}
            onClick={() => { setPicked(i); setStep(0) }}
            className="min-h-11 rounded-full border border-ink/15 px-5 transition hover:border-violet aria-pressed:border-violet aria-pressed:bg-violet/25"
          >
            {a.project.title}
          </button>
        ))}
      </div>

      <div className="mt-8 grid items-stretch gap-5 md:grid-cols-[minmax(0,11rem)_1fr_auto_1fr_minmax(0,19rem)] md:gap-0">
        <div className="flex items-center"><p className="glass w-full rounded-2xl rounded-br-none px-4 py-4 text-lg leading-snug">{agent.input}</p></div>
        <Wires />
        <div className="flex items-center gap-4 md:flex-col md:justify-center">
          <span aria-hidden="true" className="relative grid size-24 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#c4b5fd,var(--color-violet)_40%,#1e1b4b)] shadow-[0_0_70px_-6px_var(--color-violet)] md:size-32">
            <svg viewBox="0 0 100 100" fill="none" className="absolute -inset-3"><circle cx="50" cy="50" r="48" stroke="var(--color-violet)" strokeDasharray="1 7" className="spin" /></svg>
            <Sparkles className="size-9" />
          </span>
          <p className="text-lg font-medium md:text-center">{agent.core}</p>
        </div>
        <Wires count={count} step={reduced ? -1 : step} fan />
        <ol className="flex flex-col">
          {agent.steps.map((text, i) => {
            const on = reduced || i === step
            return (
              <li key={text} className="flex flex-1 items-center py-1.5">
                <span className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 transition duration-500 ${on ? 'border-accent/60 bg-accent/12 text-ink' : 'border-line bg-page/50 text-soft'}`}>
                  <span className={`grid size-6 shrink-0 place-items-center rounded-full transition duration-500 ${on ? 'bg-accent text-on-accent' : 'bg-raised'}`}><Check className="size-3.5" /></span>
                  {text}
                </span>
              </li>
            )
          })}
        </ol>
      </div>
      <Link to={`/projects/${agent.slug}`} className="mt-7 inline-flex min-h-11 items-center gap-2 text-accent-text"><span className="link-line">How I built {agent.project.title}</span> <ArrowUpRight className="size-4" /></Link>
    </div>
  )
}
