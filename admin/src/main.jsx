import { Briefcase, FileText, FolderKanban, Inbox, KeyRound, LogOut, Sparkles, Wrench } from 'lucide-react'
import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, NavLink, Route, Routes } from 'react-router-dom'
import { api, session } from './api'
import './index.css'
import { AccountPage, MessagesPage, ResourcePage, SettingsPage } from './pages'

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
      <form onSubmit={submit} className="w-full max-w-sm space-y-5 rounded-2xl border border-line bg-panel p-8">
        <h1 className="text-2xl font-semibold">Portfolio admin</h1>
        <label className="block"><span className="mb-1.5 block font-medium">Email</span>
          <input className="field" name="email" type="email" required autoComplete="username" /></label>
        <label className="block"><span className="mb-1.5 block font-medium">Password</span>
          <input className="field" name="password" type="password" required autoComplete="current-password" /></label>
        <button className="btn btn-solid w-full" disabled={state.busy}>Log in</button>
        {state.error && <p role="alert" className="text-rose-400">{state.error}</p>}
      </form>
    </main>
  )
}

function App() {
  const [signedIn, setSignedIn] = useState(() => Boolean(session.get()))
  useEffect(() => {
    const out = () => setSignedIn(false)
    window.addEventListener('signed-out', out)
    return () => window.removeEventListener('signed-out', out)
  }, [])
  if (!signedIn) return <Login onDone={() => setSignedIn(true)} />

  const item = 'flex min-h-10 shrink-0 items-center gap-3 rounded-lg px-3 whitespace-nowrap transition'
  return (
    <div className="md:grid md:min-h-dvh md:grid-cols-[14rem_1fr]">
      <nav aria-label="Admin" className="flex gap-1 overflow-x-auto border-b border-line bg-panel p-3 md:sticky md:top-0 md:h-dvh md:flex-col md:border-r md:border-b-0">
        <p className="hidden px-3 py-3 text-lg font-semibold md:block">Portfolio admin</p>
        {NAV.map(([to, label, Icon]) => (
          <NavLink key={to} to={to} className={({ isActive }) => `${item} ${isActive ? 'bg-accent/15 text-accent' : 'text-soft hover:text-white'}`}>
            <Icon className="size-4" /> {label}
          </NavLink>
        ))}
        <button className={`${item} text-soft hover:text-white md:mt-auto`} onClick={session.end}><LogOut className="size-4" /> Log out</button>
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
