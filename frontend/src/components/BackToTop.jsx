import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useState } from 'react'

export default function BackToTop() {
  const { scrollY } = useScroll()
  const [shown, setShown] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setShown(y > innerHeight * 1.2))
  return (
    <AnimatePresence>
      {shown && (
        <motion.button
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0 })}
          className="glass fixed right-4 bottom-4 z-30 grid size-12 place-items-center rounded-full hover:text-accent-text sm:right-6 sm:bottom-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
        >
          <ArrowUp className="size-5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
