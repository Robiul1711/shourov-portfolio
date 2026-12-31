import { Briefcase, FileText, FolderKanban, Eye, EyeOff, Inbox, KeyRound, LogOut, Moon, Sparkles, Sun, Wrench } from 'lucide-react'
import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, NavLink, Route, Routes } from 'react-router-dom'
import { api, session } from './api'
import './index.css'
import { AccountPage, MessagesPage, ResourcePage, SettingsPage } from './pages'
import { useTheme } from './theme'

const NAV = [
  ['/projects', 'Projects', FolderKanban],
  ['/content', 'Site content', FileText],
  ['/skills', 'Skills', Wrench],
  ['/experiences', 'Experience', Briefcase],
  ['/services', 'Services', Sparkles],
  ['/messages', 'Messages', Inbox],
  ['/account', 'Password', KeyRound],
]

function Login({ onDone }) {
  const [state, setState] = useState({})
  const [shown, setShown] = useState(false)
  async function submit(event) {
    event.preventDefault()
    const values = Object.fromEntries(new FormData(event.currentTarget))
    setState({ busy: true })
    try {
      session.set((await api('POST', '/auth/login', values)).token)
      onDone()
    } catch (err) {
      setState({ error: err.message })
    }
  }
  return (
    <main className="grid min-h-dvh place-items-center p-5">
      <form onSubmit={submit} className="w-full card max-w-md space-y-5 p-7 sm:p-10">
        <h1 className="mb-7 text-4xl font-semibold tracking-[-0.03em]">Portfolio admin</h1>
        <label className="block"><span className="mb-1.5 block font-medium">Email</span>
          <input className="field" name="email" type="email" required autoComplete="username" /></label>
        <label className="block"><span className="mb-1.5 block font-medium">Password</span>
          <span className="relative block">
            <input className="field pr-12" name="password" type={shown ? 'text' : 'password'} required autoComplete="current-password" />
            <button type="button" className="icon-btn absolute top-0.5 right-0.5" aria-label={shown ? 'Hide password' : 'Show password'} onClick={() => setShown(!shown)}>
              {shown ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </button>
          </span></label>
        <button className="btn btn-solid w-full" disabled={state.busy}>{state.busy ? 'Logging in…' : 'Log in'}</button>
        {state.error && <p role="alert" className="text-bad">{state.error}</p>}
      </form>
    </main>
  )
}

function App() {
  const [signedIn, setSignedIn] = useState(() => Boolean(session.get()))
  const [theme, toggleTheme] = useTheme()
  useEffect(() => {
    const out = () => setSignedIn(false)
    window.addEventListener('signed-out', out)
    return () => window.removeEventListener('signed-out', out)
  }, [])
  if (!signedIn) return <Login onDone={() => setSignedIn(true)} />

  const item = 'flex min-h-11 shrink-0 items-center gap-3 rounded-full px-4 whitespace-nowrap transition'
  return (
    <div className="md:grid md:min-h-dvh md:grid-cols-[16rem_1fr]">
      <nav aria-label="Admin" className="sticky top-0 z-10 flex gap-1 overflow-x-auto border-b border-line bg-card/80 p-3 backdrop-blur-xl md:m-3 md:mr-0 md:h-[calc(100dvh-1.5rem)] md:flex-col md:rounded-3xl md:border md:top-3">
        <p className="hidden px-4 pt-3 pb-5 text-xl font-semibold tracking-tight md:block">Portfolio admin</p>
        {NAV.map(([to, label, Icon]) => (
          <NavLink key={to} to={to} className={({ isActive }) => `${item} ${isActive ? 'bg-ink text-page' : 'text-soft hover:bg-raised hover:text-ink'}`}>
            <Icon className="size-4" /> {label}
          </NavLink>
        ))}
        <button className={`${item} text-soft hover:bg-raised hover:text-ink md:mt-auto`} onClick={toggleTheme}>
          {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />} {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
        <button className={`${item} text-soft hover:bg-raised hover:text-ink`} onClick={session.end}><LogOut className="size-4" /> Log out</button>
      </nav>
      <main className="min-w-0 p-5 md:p-10">
        <div className="max-w-5xl">
          <Routes>
            {['projects', 'skills', 'experiences', 'services'].map((name) => (
              <Route key={name} path={`/${name}`} element={<ResourcePage key={name} name={name} />} />
            ))}
            <Route path="/content" element={<SettingsPage />} />
            <Route path="/messages" element={<MessagesPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="*" element={<Navigate to="/projects" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>,
)
