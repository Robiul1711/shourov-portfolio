import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { Download, Menu } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { asset } from '../api'
import { usePortfolio } from '../data'
import MobileMenu from './MobileMenu'
import Monogram from './Monogram'

/** The section currently under the upper part of the screen. */
function useActiveSection(ids, enabled) {
  const [active, setActive] = useState(null)
  const list = ids.join()
  useEffect(() => {
    if (!enabled) return setActive(null)
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -60% 0px' },
    )
    list.split(',').forEach((id) => {
      const section = document.getElementById(id)
      if (section) seen.observe(section)
    })
    return () => seen.disconnect()
  }, [list, enabled])
  return active
}

export default function Header() {
  const { settings, skills, projects, experiences } = usePortfolio()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState(null)
  const close = useCallback(() => setOpen(false), [])
  const menuButton = useRef(null)
  const { pathname } = useLocation()
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 })
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40))
  useEffect(() => setOpen(false), [pathname])

  const links = [
    ['home', 'Home', true],
    ['about', 'About', true],
    ['expertise', 'Expertise', skills.length],
    ['projects', 'Projects', projects.length],
    ['experience', 'Experience', experiences.length],
    ['contact', 'Contact', true],
  ].filter(([, , show]) => show)
  const section = useActiveSection(links.map(([id]) => id), pathname === '/')
  const active = pathname.startsWith('/projects') ? 'projects' : section
  const lit = hovered ?? active
  const resume = settings.resumeUrl && { href: asset(settings.resumeUrl), target: '_blank', rel: 'noreferrer' }

  return (
    <header className="sticky top-0 z-40 h-20 pt-3">
      <motion.div
        className="mx-auto px-3 sm:px-6"
        initial={{ y: -90 }}
        animate={{ y: 0, maxWidth: scrolled ? 1040 : 1280 }}
        transition={{ type: 'spring', stiffness: 170, damping: 26 }}
      >
        <div className="glass relative flex h-15 items-center justify-between gap-3 overflow-hidden rounded-full pr-2 pl-5">
          <Link to="/#home" aria-label={`${settings.name}, home`} className="group"><Monogram className="w-9 transition-transform duration-500 group-hover:scale-110" /></Link>
          <motion.nav layoutRoot aria-label="Main" className="hidden lg:flex" onPointerLeave={() => setHovered(null)} onBlur={() => setHovered(null)}>
            {links.map(([id, label]) => (
              <Link
                key={id}
                to={`/#${id}`}
                data-gloss
                onPointerEnter={() => setHovered(id)}
                onFocus={() => setHovered(id)}
                aria-current={id === active ? 'true' : undefined}
                className={`relative rounded-full px-4 py-2.5 transition-colors ${id === lit ? 'text-ink' : 'text-ink/70'}`}
              >
                {id === lit && (
                  <motion.span layoutId="nav-gloss" aria-hidden="true" className="gloss absolute inset-0 rounded-full" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                )}
                <span className="relative">{label}</span>
              </Link>
            ))}
          </motion.nav>
          <div className="flex items-center gap-1">
            {resume && <a {...resume} className="btn btn-line min-h-11 px-5">Resume <Download className="size-4" /></a>}
            <button ref={menuButton} className="icon-btn lg:hidden" aria-label="Open menu" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
              <Menu className="size-5" />
            </button>
          </div>
          <motion.span aria-hidden="true" style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-linear-to-r from-accent to-violet" />
        </div>
      </motion.div>
      <AnimatePresence onExitComplete={() => menuButton.current?.focus({ preventScroll: true })}>
        {open && <MobileMenu links={links} active={active} name={settings.name} resume={resume} onClose={close} />}
      </AnimatePresence>
    </header>
  )
}
