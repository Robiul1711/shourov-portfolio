import { usePortfolio } from '../data'
import { Reveal, RisingText } from '../motion'
import AgentRun from './AgentRun'
import Glyph, { kindOf } from './Glyph'

const SPAN = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-12']

const Level = ({ skill }) => skill.level > 0 && <span className="ml-2 text-accent-text">{skill.level}%</span>

/** Three ways to set the same list, so neighbouring groups never look alike. */
const LISTS = {
  rows: (items) => (
    <ul className="grid grid-cols-2 gap-x-6 sm:gap-x-10">
      {items.map((s) => <li key={s._id} className="border-b border-line py-2.5 leading-snug sm:text-lg transition hover:border-accent hover:pl-2 hover:text-accent-text">{s.name}<Level skill={s} /></li>)}
    </ul>
  ),
  chips: (items) => (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => <li key={s._id} className="chip px-4 py-2 transition hover:-translate-y-0.5 hover:border-accent hover:text-accent-text">{s.name}<Level skill={s} /></li>)}
    </ul>
  ),
  large: (items) => (
    <ul className="flex flex-wrap gap-x-7 gap-y-1.5 text-2xl font-medium tracking-tight sm:text-3xl">
      {items.map((s) => <li key={s._id} className="text-ink/75 transition hover:text-accent-text">{s.name}<Level skill={s} /></li>)}
    </ul>
  ),
}
const LIST_FOR = { backend: 'rows', frontend: 'chips', database: 'large', devops: 'chips', integrations: 'large', other: 'chips' }

export default function Expertise() {
  const { skills } = usePortfolio()
  if (!skills.length) return null
  const groups = Object.entries(Object.groupBy(skills, (s) => s.category || 'Other')).map(([name, items]) => ({ name, items, kind: kindOf(name) }))
  const ai = groups.find((g) => g.kind === 'ai')
  const rest = groups.filter((g) => g !== ai)
  return (
    <section id="expertise" className="section">
      <RisingText text="Technical expertise" className="heading" />

      {ai && (
        <Reveal className="edge mt-12 overflow-hidden rounded-[2rem] bg-card bg-[radial-gradient(60rem_34rem_at_50%_70%,rgb(139_92_246/0.3),transparent_70%)] p-6 sm:p-12">
          <div className="mb-10 grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_1.3fr]">
            <h3 className="font-display text-3xl leading-tight font-medium tracking-[-0.04em] sm:text-4xl">{ai.name}</h3>
            {LISTS.chips(ai.items)}
          </div>
          <AgentRun />
        </Reveal>
      )}

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        {rest.map(({ name, items, kind }, i) => (
          <Reveal key={name} delay={(i % 2) * 0.1} className={`group edge overflow-hidden rounded-[2rem] bg-card/70 p-6 sm:p-9 ${SPAN[i % SPAN.length]}`}>
            <div className="mb-8 flex items-start justify-between gap-6">
              <h3 className="font-display text-xl leading-snug font-medium tracking-[-0.03em] sm:text-2xl">{name}</h3>
              <Glyph kind={kind} className="w-20 shrink-0 transition-transform duration-700 group-hover:scale-115 sm:w-24" />
            </div>
            {LISTS[LIST_FOR[kind]](items)}
          </Reveal>
        ))}
      </div>
    </section>
  )
}
