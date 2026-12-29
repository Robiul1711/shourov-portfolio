import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { getPortfolio } from './api'

const Ctx = createContext(null)
export const usePortfolio = () => useContext(Ctx)

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(null)
  const [failed, setFailed] = useState(false)

  const load = useCallback(() => {
    setFailed(false)
    getPortfolio().then(setData, () => setFailed(true))
  }, [])
  useEffect(load, [load])
  useEffect(() => {
    if (data) document.documentElement.style.setProperty('--accent', data.settings.accentColor)
  }, [data])

  if (failed) {
    return (
      <main className="grid min-h-dvh place-content-center justify-items-center gap-5 px-6 text-center">
        <p className="text-lg">The portfolio could not be loaded.</p>
        <button className="btn btn-solid" onClick={load}>Try again</button>
      </main>
    )
  }
  if (!data) {
    return (
      <main className="grid min-h-dvh place-content-center" role="status" aria-label="Loading">
        <div className="size-10 animate-spin rounded-full border-2 border-line border-t-accent" />
      </main>
    )
  }
  return <Ctx.Provider value={data}>{children}</Ctx.Provider>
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
