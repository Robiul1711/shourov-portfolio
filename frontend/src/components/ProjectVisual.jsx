import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { asset } from '../api'
import { EASE } from '../motion'

/** What the poster draws, by the kind of product. */
const POSTERS = {
  // a voice, for assistants
  wave: Array.from({ length: 44 }, (_, i) => {
    const h = 14 + 84 * Math.abs(Math.sin(i * 0.31 + 1) * Math.cos(i * 0.13))
    return <path key={i} d={`M${i * 10 + 5} ${120 - h}V${120 + h}`} strokeWidth="3" opacity={0.3 + h / 140} />
  }),
  // a route with stops, for travel and mobile apps
  route: (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-10 ${50 + i * 34}C90 ${-10 + i * 40} 190 ${110 + i * 26} 290 ${50 + i * 30}S410 ${20 + i * 40} 450 ${70 + i * 30}`} opacity="0.16" />)}
      <path d="M40 196C110 190 96 104 168 108S262 176 312 128 340 50 400 46" strokeWidth="3" strokeDasharray="2 9" />
      {[[40, 196], [168, 108], [312, 128], [400, 46]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="15" opacity="0.35" /><circle cx={x} cy={y} r="6" fill="var(--accent)" stroke="none" /></g>)}
    </>
  ),
  // people linked to each other, for social products
  network: (() => {
    const nodes = [[220, 120, 24], [90, 62, 13], [150, 190, 15], [320, 50, 14], [362, 168, 17], [262, 214, 9], [44, 150, 9], [402, 96, 8], [196, 34, 9]]
    const links = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 6], [2, 6], [3, 7], [4, 7], [1, 8], [3, 8], [2, 5], [4, 5]]
    return (
      <>
        {links.map(([a, b]) => <path key={`${a}-${b}`} d={`M${nodes[a][0]} ${nodes[a][1]}L${nodes[b][0]} ${nodes[b][1]}`} opacity="0.45" />)}
        {nodes.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} strokeWidth="2.5" fill="var(--color-card)" />)}
      </>
    )
  })(),
}

/** Drawn cover for projects without a screenshot. */
function Poster({ project }) {
  const about = `${project.category} ${project.summary}`
  const kind = /social|creator|community/i.test(about) ? 'network' : /travel|mobile|map/i.test(about) ? 'route' : 'wave'
  return (
    <div aria-hidden="true" className="size-full bg-card bg-[radial-gradient(circle_at_85%_0%,rgb(139_92_246/0.45),transparent_60%),radial-gradient(circle_at_0%_100%,color-mix(in_srgb,var(--accent)_28%,transparent),transparent_55%)]">
      <svg viewBox="0 0 440 240" preserveAspectRatio="xMidYMid slice" fill="none" stroke="url(#poster)" strokeWidth="1.5" strokeLinecap="round" className="size-full transition-transform duration-1000 ease-out group-hover:scale-[1.06]">
        <defs><linearGradient id="poster" gradientUnits="userSpaceOnUse" x1="0" x2="440" y1="0" y2="0"><stop stopColor="var(--accent)" /><stop offset="1" stopColor="#a78bfa" /></linearGradient></defs>
        {POSTERS[kind]}
      </svg>
    </div>
  )
}

/** Screenshot (or poster) that wipes open on scroll and drifts slightly behind its frame. */
export default function ProjectVisual({ project, className = '' }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['-2.5%', '2.5%'])
  return (
    <div ref={ref} className={className}>
      <motion.div
        className="edge relative size-full overflow-hidden rounded-[1.75rem]"
        initial={reduced ? false : { clipPath: 'inset(12% 8% 12% 8% round 28px)', opacity: 0.2 }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)', opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[2.5%]">
          {project.image
            ? <img src={asset(project.image)} alt={`${project.title} screenshot`} loading="lazy" className="size-full object-cover object-left-top transition-transform duration-1000 ease-out group-hover:scale-[1.04]" />
            : <Poster project={project} />}
        </motion.div>
      </motion.div>
    </div>
  )
}
