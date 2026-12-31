import { animate, motion, useInView, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export const EASE = [0.22, 1, 0.36, 1]

/** Fades and lifts its content the first time it scrolls into view. */
export function Reveal({ as = 'div', delay = 0, y = 28, ...props }) {
  const Tag = motion[as]
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -70px' }}
      transition={{ duration: 0.75, delay, ease: EASE }}
      {...props}
    />
  )
}

/** Heading whose words rise one after another. */
export function RisingText({ as: Tag = 'h2', text, className, delay = 0 }) {
  return (
    <Tag className={className}>
      <motion.span initial="hidden" whileInView="shown" viewport={{ once: true, margin: '0px 0px -50px' }} transition={{ staggerChildren: 0.06, delayChildren: delay }}>
        {text.split(' ').map((word, i) => (
          <span key={i}>
            <span className="-my-[0.18em] -mr-[0.08em] inline-block overflow-hidden py-[0.18em] pr-[0.08em] align-bottom">
              <motion.span className="inline-block" variants={{ hidden: { y: '115%' }, shown: { y: 0, transition: { duration: 0.8, ease: EASE } } }}>{word}</motion.span>
            </span>{' '}
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}

/** Pulls its content slightly toward the pointer. */
export function Magnetic({ children, className = 'inline-block' }) {
  const x = useSpring(0, { stiffness: 220, damping: 16 })
  const y = useSpring(0, { stiffness: 220, damping: 16 })
  const reduced = useReducedMotion()
  const move = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - box.left - box.width / 2) * 0.22)
    y.set((e.clientY - box.top - box.height / 2) * 0.3)
  }
  return <motion.span className={className} style={{ x, y }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }}>{children}</motion.span>
}

/** Counts up to the number inside a value such as "8+" or "50%". */
export function CountUp({ value }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -60px' })
  const reduced = useReducedMotion()
  const [, before, digits, after] = /^(\D*)(\d+)(.*)$/.exec(value) ?? []
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen || !digits || reduced) return
    const run = animate(0, Number(digits), { duration: 1.4, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) })
    return () => run.stop()
  }, [seen, digits, reduced])
  if (!digits || reduced) return value
  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{before}{n}{after}</span>
    </span>
  )
}

/** Pointer position as CSS variables, for the light on .edge and .gloss surfaces. */
export function spotlight(event) {
  const target = event.target.closest('[data-gloss], .edge')
  if (!target) return
  const box = target.getBoundingClientRect()
  target.style.setProperty('--x', `${event.clientX - box.left}px`)
  target.style.setProperty('--y', `${event.clientY - box.top}px`)
}
