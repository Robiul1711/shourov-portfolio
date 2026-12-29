import { Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { asset } from '../api'
import { usePortfolio } from '../data'

export default function Header() {
  const { settings, skills, projects, experiences } = usePortfolio()
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location])

  const links = [
    ['About', '/#about', true],
    ['Skills', '/#skills', skills.length],
    ['Projects', '/projects', projects.length],
    ['Experience', '/#experience', experiences.length],
    ['Contact', '/#contact', true],
  ].filter(([, , show]) => show)

  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-ink/80 backdrop-blur-md">
      <div className="wrap flex h-18 items-center justify-between gap-4">
        <Link to="/" className="font-mono text-lg font-semibold">
          <span className="text-accent">&lt;</span>{settings.logoText || settings.name}<span className="text-accent">/&gt;</span>
        </Link>
        <nav aria-label="Main" className="hidden rounded-full border border-line bg-panel/70 p-1 md:flex">
          {links.map(([label, to]) => (
            <Link
              key={label}
              to={to}
              className={`rounded-full px-4 py-2 text-sm transition hover:text-accent ${
                to === '/projects' && location.pathname.startsWith(to) ? 'bg-accent/15 text-accent' : 'text-soft'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {settings.resumeUrl && (
            <a href={asset(settings.resumeUrl)} target="_blank" rel="noreferrer" className="btn btn-line px-5 text-sm">
              Resume <Download className="size-4" />
            </a>
          )}
          <button
            className="grid size-11 place-items-center rounded-full border border-line md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="wrap absolute inset-x-0 top-full flex flex-col border-y border-line bg-ink py-3 md:hidden">
          {links.map(([label, to]) => <Link key={label} to={to} className="py-3 text-lg">{label}</Link>)}
        </nav>
      )}
    </header>
  )
}
