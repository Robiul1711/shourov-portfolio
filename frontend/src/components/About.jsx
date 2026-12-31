import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Cloud, Code, Database, Layout, Palette, Server, Smartphone, Workflow } from 'lucide-react'
import { useRef } from 'react'
import { PROCESS } from '../content'
import { usePortfolio } from '../data'
import { CountUp, Reveal, RisingText } from '../motion'

const ICONS = { code: Code, server: Server, database: Database, layout: Layout, smartphone: Smartphone, workflow: Workflow, palette: Palette, cloud: Cloud }

function Word({ progress, range, children }) {
  const opacity = useTransform(progress, range, [0.22, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

/** The introduction lights up word by word as it is scrolled through. */
function Statement({ text }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 88%', 'end 55%'] })
  const words = text.split(/\s+/)
  return (
    <p ref={ref} className="text-[clamp(1.4rem,2.9vw,2.5rem)] leading-[1.35] font-medium tracking-[-0.025em]">
      {reduced ? text : words.map((w, i) => <Word key={i} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 3) / words.length)]}>{w}</Word>)}
    </p>
  )
}

function Process() {
  return (
    <ol className="relative mt-12 grid gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
      <svg aria-hidden="true" className="absolute top-[5px] left-0 hidden h-0.5 w-full overflow-visible lg:block" preserveAspectRatio="none" viewBox="0 0 100 1">
        <path d="M0 .5H100" stroke="var(--color-line)" vectorEffect="non-scaling-stroke" />
        <path d="M0 .5H100" stroke="var(--accent)" strokeWidth="2" vectorEffect="non-scaling-stroke" className="packets" />
      </svg>
      {PROCESS.map((step, i) => (
        <Reveal as="li" key={step} delay={i * 0.07} className="relative flex items-center gap-3 lg:block">
          <span aria-hidden="true" className="block size-3 rounded-full border-2 border-accent bg-page" />
          <span className="text-lg lg:mt-4 lg:block">{step}</span>
        </Reveal>
      ))}
    </ol>
  )
}

export default function About() {
  const { settings: s, services } = usePortfolio()
  return (
    <section id="about" className="section">
      <div className="lg:w-10/12"><Statement text={s.intro} /></div>

      {s.stats.length > 0 && (
        <dl className="mt-20 grid grid-cols-2 items-end gap-x-6 gap-y-12 lg:grid-cols-[1.5fr_1.5fr_1fr_1fr]">
          {s.stats.map(({ value, label }, i) => (
            <Reveal key={label} delay={i * 0.08} className="flex flex-col-reverse gap-3 border-l border-line pl-5">
              <dt className="min-h-12 text-soft">{label}</dt>
              <dd className={`font-display leading-none font-medium tracking-[-0.06em] ${i < 2 ? 'text-gradient text-[clamp(3.5rem,9vw,8rem)]' : 'text-[clamp(2.5rem,5vw,4rem)]'}`}><CountUp value={value} /></dd>
            </Reveal>
          ))}
        </dl>
      )}

      <div className="mt-24 grid gap-x-16 gap-y-8 lg:grid-cols-[1.2fr_1fr]">
        <RisingText text={s.aboutTitle || 'About'} className="heading" />
        <Reveal as="p" className="leading-relaxed whitespace-pre-line text-soft lg:text-lg">{s.about}</Reveal>
      </div>
      <Process />

      {services.length > 0 && (
        <ul className="mt-20">
          {services.map((item) => {
            const Icon = ICONS[item.icon] ?? Code
            return (
              <Reveal as="li" key={item._id} className="group relative grid items-center gap-x-8 gap-y-2 border-t border-line py-7 last:border-b md:grid-cols-[3rem_1fr_1.2fr]">
                <span aria-hidden="true" className="absolute inset-0 -z-10 origin-left scale-x-0 bg-linear-to-r from-accent/12 to-transparent transition-transform duration-500 group-hover:scale-x-100" />
                <Icon className="size-7 text-accent transition-transform duration-500 group-hover:translate-x-3 group-hover:scale-110" />
                <h3 className="text-2xl font-medium tracking-tight transition-transform duration-500 md:group-hover:translate-x-3">{item.title}</h3>
                <p className="leading-relaxed text-soft">{item.description}</p>
              </Reveal>
            )
          })}
        </ul>
      )}
    </section>
  )
}
