import { AnimatePresence } from 'framer-motion'
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { getPortfolio } from './api'
import Preloader from './components/Preloader'

const INTRO = 1000 // long enough for the monogram to draw

const Ctx = createContext(null)

/** The accent comes from the admin and fills whole sections, so the text on it follows its brightness. */
function applyAccent(hex) {
  const channels = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex)?.slice(1)
  if (!channels) return
  const [r, g, b] = channels.map((c) => {
    const v = parseInt(c, 16) / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  const light = 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.2
  const root = document.documentElement.style
  root.setProperty('--accent', hex)
  root.setProperty('--on-accent', light ? '#080b12' : '#ffffff')
}
export const usePortfolio = () => useContext(Ctx)

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(null)
  const [failed, setFailed] = useState(false)
  const [intro, setIntro] = useState(true)

  const load = useCallback(() => {
    setFailed(false)
    getPortfolio().then(setData, () => setFailed(true))
  }, [])
  useEffect(load, [load])
  useEffect(() => {
    const timer = setTimeout(() => setIntro(false), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : INTRO)
    return () => clearTimeout(timer)
  }, [])
  useEffect(() => {
    if (data) applyAccent(data.settings.accentColor)
  }, [data])

  if (failed) {
    return (
      <main className="grid min-h-dvh place-content-center justify-items-center gap-5 px-6 text-center">
        <p className="text-lg">The portfolio could not be loaded.</p>
        <button className="btn btn-solid" onClick={load}>Try again</button>
      </main>
    )
  }
  const ready = data && !intro
  return (
    <>
      <AnimatePresence>{!ready && <Preloader key="preloader" />}</AnimatePresence>
      {ready && <Ctx.Provider value={data}>{children}</Ctx.Provider>}
    </>
  )
}

export function usePageTitle(title) {
  const { settings } = usePortfolio()
  useEffect(() => {
    document.title = title ? `${title} | ${settings.name}` : settings.metaTitle || settings.name
    if (settings.metaDescription) {
      document.querySelector('meta[name=description]')?.setAttribute('content', settings.metaDescription)
    }
  }, [title, settings])
}
