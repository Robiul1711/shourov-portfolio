import { motion } from 'framer-motion'

/** M and I drawn as one circuit trace, ending in a live node. */
export default function Monogram({ className, draw = false }) {
  const line = draw && { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 0.8, ease: 'easeInOut' } }
  const dot = draw && { initial: { scale: 0 }, animate: { scale: 1 }, transition: { delay: 0.7, type: 'spring', stiffness: 400, damping: 14 } }
  return (
    <svg viewBox="0 0 40 32" fill="none" className={className} aria-hidden="true">
      <motion.path d="M4 28V5l10 13L24 5v23h10V13" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" {...line} />
      <motion.circle cx="34" cy="5" r="3" fill="#a3ff12" {...dot} />
    </svg>
  )
}
