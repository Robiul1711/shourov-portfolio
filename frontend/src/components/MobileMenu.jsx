import { motion } from 'framer-motion'
import { ArrowUpRight, Download, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Monogram from './Monogram'
import Socials from './Socials'

const backdrop = { closed: { opacity: 0 }, open: { opacity: 1 } }
const panel = {
  closed: { x: '105%', transition: { type: 'tween', duration: 0.25, ease: 'easeIn' } },
  open: { x: 0, transition: { type: 'spring', stiffness: 320, damping: 34, delayChildren: 0.1, staggerChildren: 0.05 } },
}
const item = { closed: { opacity: 0, x: 32 }, open: { opacity: 1, x: 0 } }

/** Side drawer for small screens. A modal <dialog> keeps focus inside and the page behind it inactive. */
export default function MobileMenu({ links, active, name, resume, onClose }) {
  const dialog = useRef(null)
  const closeButton = useRef(null)

  useEffect(() => {
    const root = document.documentElement
    const wide = matchMedia('(min-width: 64rem)')
    if (!dialog.current.open) dialog.current.showModal()
    closeButton.current.focus({ preventScroll: true })
    root.style.overflow = 'hidden'
    wide.addEventListener('change', onClose)
    return () => {
      root.style.overflow = ''
      wide.removeEventListener('change', onClose)
    }
  }, [onClose])

  return (
    <motion.dialog
      ref={dialog}
      aria-label="Menu"
      onCancel={(e) => { e.preventDefault(); onClose() }}
      initial="closed"
      animate="open"
      exit="closed"
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent text-ink backdrop:bg-transparent"
    >
      <motion.div variants={backdrop} onClick={onClose} className="absolute inset-0 bg-page/60 backdrop-blur-sm" />
      <motion.div
        variants={panel}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={{ left: 0, right: 0.9 }}
        onDragEnd={(_e, { offset, velocity }) => (offset.x > 90 || velocity.x > 500) && onClose()}
        className="glass glass-panel absolute inset-y-2 right-2 flex w-[min(20rem,calc(100%-3.5rem))] flex-col overflow-y-auto rounded-[1.75rem] p-4"
      >
        <div className="flex items-center justify-between pl-3">
          <span className="flex items-center gap-3 font-medium"><Monogram className="w-8" /> {name}</span>
          <button ref={closeButton} className="icon-btn" aria-label="Close menu" onClick={onClose}><X className="size-5" /></button>
        </div>
        <nav aria-label="Mobile" className="my-6 flex flex-col gap-1">
          {links.map(([id, label]) => (
            <motion.div key={id} variants={item}>
              <Link
                to={`/#${id}`}
                draggable={false}
                onClick={onClose}
                aria-current={id === active ? 'true' : undefined}
                className={`flex items-center justify-between rounded-2xl border border-transparent px-4 py-3 text-2xl font-medium tracking-tight active:bg-raised ${id === active ? 'gloss' : ''}`}
              >
                {label} <ArrowUpRight className="size-5 text-soft" />
              </Link>
            </motion.div>
          ))}
        </nav>
        <motion.div variants={item} className="mt-auto space-y-4">
          {resume && <a {...resume} draggable={false} className="btn btn-solid w-full">Resume <Download className="size-4" /></a>}
          <div className="flex justify-center"><Socials /></div>
        </motion.div>
      </motion.div>
    </motion.dialog>
  )
}
