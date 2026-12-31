import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import { usePortfolio } from '../data'
import { Reveal, RisingText } from '../motion'
import Metrics from './Metrics'

function Job({ e }) {
  return (
    <li className="relative grid gap-x-12 gap-y-5 pb-20 pl-10 last:pb-0 md:pl-16 lg:grid-cols-[17rem_1fr]">
      <motion.span
        aria-hidden="true"
        className="absolute top-2 left-0 grid size-5 place-items-center rounded-full border-2 border-accent bg-page"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '0px 0px -35%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 16 }}
      >
        <i className={`size-2 rounded-full ${e.current ? 'blink bg-lime' : 'bg-accent'}`} />
      </motion.span>
      <Reveal>
        <p className="text-xl font-medium">{e.period}</p>
        <p className="mt-1 text-soft">{e.location}</p>
      </Reveal>
      <Reveal delay={0.08}>
        <h3 className="font-display text-2xl leading-tight font-medium tracking-[-0.04em] sm:text-4xl">{e.organization || e.title}</h3>
        {e.organization && <p className="mt-3 text-xl text-accent-text">{e.title}</p>}
        {e.description && <p className="mt-5 leading-relaxed whitespace-pre-line text-soft">{e.description}</p>}
        {e.highlights.length > 0 && (
          <ul className="mt-6 max-w-[68ch] text-lg leading-relaxed">
            {e.highlights.map((h) => <li key={h} className="border-t border-line py-4 text-ink/80 transition-colors hover:border-accent hover:text-ink"><Metrics>{h}</Metrics></li>)}
          </ul>
        )}
        {e.tags.length > 0 && <ul className="mt-4 flex flex-wrap gap-2">{e.tags.map((t) => <li key={t} className="chip">{t}</li>)}</ul>}
      </Reveal>
    </li>
  )
}

function Timeline({ items }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 65%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  return (
    <ol ref={ref} className="relative mt-14">
      <li aria-hidden="true" role="presentation" className="absolute top-3 bottom-0 left-[9px] w-0.5 bg-line">
        <motion.span style={{ scaleY }} className="block size-full origin-top bg-linear-to-b from-accent to-violet" />
      </li>
      {items.map((e) => <Job key={e._id} e={e} />)}
    </ol>
  )
}

function Education({ education, certificates }) {
  return (
    <div className="mt-28 grid gap-x-16 gap-y-14 lg:grid-cols-[1.4fr_1fr]">
      {education.length > 0 && (
        <div>
          <RisingText text="Education" className="heading mb-8" />
          {education.map((e) => (
            <Reveal key={e._id} className="mb-8 border-l-2 border-violet pl-6">
              <h3 className="text-2xl leading-snug font-medium tracking-tight sm:text-3xl">{e.title}</h3>
              <p className="mt-3 text-lg text-accent-text">{[e.organization, e.location].filter(Boolean).join(', ')}</p>
              <p className="mt-1 text-lg text-soft">{[e.period, e.description].filter(Boolean).join('. ')}</p>
            </Reveal>
          ))}
        </div>
      )}
      {certificates.length > 0 && (
        <div>
          <RisingText text="Certifications" className="heading mb-8 lg:text-[clamp(1.6rem,2.8vw,2.4rem)] lg:leading-[1.7]" />
          <ul>
            {certificates.map((e, i) => (
              <Reveal as="li" key={e._id} delay={i * 0.08} className="border-t border-line py-5 last:border-b">
                <h3 className="text-lg leading-snug font-medium">{e.title}</h3>
                <p className="mt-1 text-soft">{[e.organization, e.period].filter(Boolean).join(', ')}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default function Experience() {
  const { experiences } = usePortfolio()
  if (!experiences.length) return null
  const of = (type) => experiences.filter((e) => e.type === type)
  return (
    <section id="experience" className="section">
      {of('work').length > 0 && (
        <>
          <RisingText text="Professional experience" className="heading" />
          <Timeline items={of('work')} />
        </>
      )}
      <Education education={of('education')} certificates={of('certification')} />
    </section>
  )
}
