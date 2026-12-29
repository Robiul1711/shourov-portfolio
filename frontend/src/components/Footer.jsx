import { usePortfolio } from '../data'
import Socials from './Socials'

export default function Footer() {
  const { settings } = usePortfolio()
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col items-center justify-between gap-5 py-8 sm:flex-row">
        <p className="text-sm text-dim">© {new Date().getFullYear()} {settings.name}</p>
        <Socials />
      </div>
    </footer>
  )
}
