import { motion } from 'framer-motion'
import Monogram from './Monogram'

export default function Preloader() {
  return (
    <motion.div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[70] grid place-content-center bg-page"
      exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
    >
      <Monogram draw className="w-24" />
    </motion.div>
  )
}
