import { Link } from 'react-router-dom'
import { usePortfolio } from '../data'
import Monogram from './Monogram'
import Socials from './Socials'

export default function Footer() {
  const { settings: s } = usePortfolio()
  return (
    <footer className="mt-10 overflow-hidden border-t border-line bg-card/50">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-6 pt-12 pb-24 sm:pb-12">
        <Link to="/#home" className="flex items-center gap-4"><Monogram className="w-11" /><span><span className="block text-lg font-medium">{s.name}</span><span className="text-soft">{s.role}</span></span></Link>
        <Socials />
        <p className="w-full text-soft sm:pr-20">© {new Date().getFullYear()} {s.name}. {s.location}</p>
      </div>
    </footer>
  )
}
