import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { asset } from '../api'
import { HERO } from '../content'
import { usePortfolio } from '../data'
import { EASE, Magnetic } from '../motion'
import Socials from './Socials'

function Rotator({ items }) {
  const [i, setI] = useState(0)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced || items.length < 2) return
    const timer = setInterval(() => setI((n) => (n + 1) % items.length), 2800)
    return () => clearInterval(timer)
  }, [items.length, reduced])
  if (!items.length) return null
  if (reduced) return <p className="text-accent-text">{items.join(', ')}</p>
  return (
    <p className="h-7 overflow-hidden text-lg text-accent-text">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={i} className="block" initial={{ y: 26 }} animate={{ y: 0 }} exit={{ y: -26 }} transition={{ duration: 0.35, ease: EASE }}>
          {items[i]}
        </motion.span>
      </AnimatePresence>
    </p>
  )
}

/** Rings around the portrait, with signals running along them. */
function Orbits() {
  return (
    <svg viewBox="0 0 600 600" fill="none" aria-hidden="true" className="absolute top-1/2 left-1/2 w-[128%] max-w-none -translate-1/2">
      <circle cx="300" cy="300" r="292" stroke="rgb(148 163 184 / 0.14)" />
      <circle cx="300" cy="300" r="292" stroke="var(--color-violet)" strokeWidth="1.5" pathLength="1" className="signal [animation-duration:9s]" />
      <circle cx="300" cy="300" r="232" stroke="rgb(148 163 184 / 0.2)" strokeDasharray="2 10" className="spin" />
      <circle cx="300" cy="300" r="262" stroke="var(--accent)" strokeWidth="1.5" pathLength="1" className="signal [animation-direction:reverse] [animation-duration:6.5s]" />
    </svg>
  )
}

/**
 * The backdrop a photo needs: none for a cut-out (the glow shows through), or the photo's own
 * corner color when it has a solid background, so its edge never shows as a line across the arch.
 */
function backdropOf(img) {
  try {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    const w = img.naturalWidth
    const h = img.naturalHeight
    ctx.drawImage(img, w * 0.05, h * 0.05, w * 0.03, h * 0.03, 0, 0, 1, 1) // inside any thin border
    const [red, green, blue, alpha] = ctx.getImageData(0, 0, 1, 1).data
    return alpha < 200 ? undefined : `rgb(${red} ${green} ${blue})`
  } catch {
    return undefined // the image host does not allow reading pixels
  }
}

const SPOTS = ['top-[9%] -left-[4%]', 'top-[30%] -right-[9%]', 'bottom-[4%] left-[-6%]', 'bottom-[17%] -right-[7%]']
const FLOATING = ['Python', 'React', 'Django', 'LangChain', 'FastAPI', 'PostgreSQL']

function Portrait({ x, y }) {
  const { settings: s, skills } = usePortfolio()
  const tools = FLOATING.filter((name) => skills.some((k) => k.name === name)).slice(0, SPOTS.length)
  const [backdrop, setBackdrop] = useState()
  const back = { x: useTransform(x, (v) => v * -14), y: useTransform(y, (v) => v * -14) }
  const front = { x: useTransform(x, (v) => v * 26), y: useTransform(y, (v) => v * 26) }
  return (
    <motion.div
      className="relative mx-auto aspect-[5/6] w-[min(76%,21rem)] md:mx-0 md:w-full"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
    >
      <motion.div style={back} className="absolute inset-0"><Orbits /></motion.div>
      <div className="edge absolute inset-0 overflow-hidden rounded-[50%_50%_2.5rem_2.5rem/41.67%_41.67%_2.5rem_2.5rem] bg-[radial-gradient(circle_at_50%_38%,color-mix(in_srgb,var(--accent)_60%,transparent),rgb(139_92_246/0.5)_45%,var(--color-card)_85%)]">
        <span aria-hidden="true" className="absolute inset-0" style={{ background: backdrop }} />
        <img
          src={asset(s.photo)}
          alt={s.name}
          crossOrigin="anonymous"
          fetchPriority="high"
          onLoad={(e) => setBackdrop(backdropOf(e.currentTarget))}
          className="absolute inset-x-0 bottom-0 aspect-square w-full scale-[1.03] object-cover object-top [clip-path:inset(2%_0_0)]"
        />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-page/85 to-transparent" />
      </div>
      <motion.ul style={front} aria-hidden="true" className="absolute inset-0">
        {tools.map((name, i) => (
          <li key={name} className={`absolute ${SPOTS[i]}`}>
            <span className="glass float flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium" style={{ animationDelay: `${i * -1.7}s` }}>
              <i className={`size-1.5 rounded-full ${i % 2 ? 'bg-violet' : 'bg-accent'}`} />{name}
            </span>
          </li>
        ))}
      </motion.ul>
    </motion.div>
  )
}

const rise = (delay) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } })

export default function Hero() {
  const { settings: s, projects } = usePortfolio()
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  const lift = useTransform(scrollY, [0, 700], [0, reduced ? 0 : -90])
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 60, damping: 18 })
  const y = useSpring(my, { stiffness: 60, damping: 18 })
  const track = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    mx.set(e.clientX / innerWidth - 0.5)
    my.set(e.clientY / innerHeight - 0.5)
  }

  return (
    <section id="home" onPointerMove={track} className="wrap relative scroll-mt-24 pt-4 pb-14 lg:min-h-[calc(100dvh-5rem)] lg:pb-10">
      <div className="grid items-center gap-x-6 gap-y-12 md:grid-cols-12">
        <motion.div style={{ y: lift }} className="relative z-10 md:col-span-7 md:row-start-1 lg:col-span-8">
          <motion.div {...rise(0.1)} className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="text-lg font-medium sm:text-xl">{s.name}</p>
            <p className="flex items-center gap-2.5 text-soft">
              <span aria-hidden="true" className="blink size-2 rounded-full bg-lime shadow-[0_0_12px_var(--color-lime)]" />{HERO.status}
            </p>
          </motion.div>

          <h1 aria-label={HERO.lines.join(' ')} className="mt-6 text-[clamp(2.35rem,min(11vw,12.4vh),3.6rem)] leading-[1.04] font-medium tracking-[-0.06em] lg:text-[clamp(3rem,min(6.7vw,9.4vh),6rem)]">
            {HERO.lines.map((line, i) => (
              <span key={line} aria-hidden="true" className={`-my-[0.16em] block overflow-hidden py-[0.16em] pr-[0.1em] ${['', 'lg:pl-[0.9em]', '', 'lg:pl-[0.9em]'][i]}`}>
                <motion.span
                  className={`inline-block pr-[0.06em] pb-[0.14em] -mb-[0.14em] ${line === HERO.highlight ? 'text-gradient' : ''}`}
                  initial={{ y: '115%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.09, ease: EASE }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="mt-6 grid gap-5 lg:max-w-2xl">
            <motion.div {...rise(0.6)}>
              <p className="text-lg font-medium sm:text-xl">{s.role}</p>
              <Rotator items={s.headlines} />
            </motion.div>
            <motion.p {...rise(0.7)} className="max-w-[46ch] text-lg leading-relaxed text-soft">{HERO.text}</motion.p>
            <motion.div {...rise(0.8)} className="flex flex-wrap items-center gap-3">
              {projects.length > 0 && <Magnetic><Link to="/#projects" className="btn btn-solid">Explore My Work <ArrowRight className="size-4" /></Link></Magnetic>}
              <Magnetic><Link to="/#contact" className="btn btn-line">Let’s Connect <ArrowUpRight className="size-4" /></Link></Magnetic>
              <Socials />
            </motion.div>
          </div>
        </motion.div>
        {s.photo && <div className="md:col-span-5 md:row-start-1 md:pr-4 lg:col-span-4 lg:col-start-9 lg:-ml-10 lg:pr-6"><Portrait x={x} y={y} /></div>}
      </div>
    </section>
  )
}
