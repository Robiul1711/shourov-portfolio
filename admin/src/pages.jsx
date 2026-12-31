import { ArrowDown, ArrowUp, Mail, MailOpen, Pencil, Plus, Trash2 } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { api, asset, session } from './api'
import Form from './Form'
import { RESOURCES, SETTINGS } from './schema'

function useLoad(path) {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const load = useCallback(async () => {
    try {
      setData(await api('GET', path))
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }, [path])
  useEffect(() => { load() }, [load])
  return { data, setData, error, setError, load }
}

const Title = ({ children }) => <h1 className="text-4xl font-semibold tracking-[-0.03em]">{children}</h1>
const Problem = ({ children }) => children ? <p role="alert" className="my-4 rounded-2xl border border-bad/40 bg-bad/10 px-4 py-3 text-bad">{children}</p> : null

export function ResourcePage({ name }) {
  const r = RESOURCES[name]
  const { data, setData, error, setError, load } = useLoad(`/admin/${name}`)
  const [editing, setEditing] = useState(null)
  const [busy, setBusy] = useState(false)

  // Runs a change, then reloads so the list always shows what the server has
  async function run(change) {
    setBusy(true)
    try {
      await change()
      await load()
    } catch (err) {
      await load()
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }
  function move(i, step) {
    const next = [...data]
    ;[next[i], next[i + step]] = [next[i + step], next[i]]
    setData(next)
    run(() => api('PUT', `/admin/${name}/reorder`, { ids: next.map((x) => x._id) }))
  }
  async function save(values) {
    if (editing._id) await api('PUT', `/admin/${name}/${editing._id}`, values)
    else await api('POST', `/admin/${name}`, values)
    await load()
    setEditing(null)
  }

  if (editing) {
    return (
      <>
        <Title>{editing._id ? `Edit ${r.singular}` : `New ${r.singular}`}</Title>
        <div className="mt-6"><Form fields={r.fields} item={editing} onSave={save} onCancel={() => setEditing(null)} /></div>
      </>
    )
  }
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Title>{r.label}</Title>
        <button className="btn btn-solid" onClick={() => setEditing(r.defaults ?? {})}><Plus className="size-4" /> Add {r.singular}</button>
      </div>
      <Problem>{error}</Problem>
      {!data && !error && <p className="mt-6 text-soft">Loading…</p>}
      {data?.length === 0 && <p className="mt-6 text-soft">Nothing here yet. Add your first {r.singular}.</p>}
      {data?.length > 0 && (
        <ul className="card mt-6 divide-y divide-line">
          {data.map((item, i) => (
            <li key={item._id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-4 sm:px-6">
              {r.image && (item.image
                ? <img src={asset(item.image)} alt="" className="h-14 w-24 rounded-xl border border-line object-cover" />
                : <span className="grid h-14 w-24 place-items-center rounded-xl border border-dashed border-line text-sm text-soft">No image</span>)}
              <div className="min-w-40 flex-1">
                <p className="text-lg font-medium">
                  {r.title(item)}
                  {r.badges?.(item).map((b) => <span key={b} className="ml-2 inline-block rounded-full bg-tint px-2.5 py-0.5 text-sm font-normal text-accent-text">{b}</span>)}
                </p>
                <p className="text-soft">{r.detail(item)}</p>
              </div>
              <div className="flex">
                <button className="icon-btn" aria-label={`Move ${r.title(item)} up`} disabled={busy || i === 0} onClick={() => move(i, -1)}><ArrowUp className="size-4" /></button>
                <button className="icon-btn" aria-label={`Move ${r.title(item)} down`} disabled={busy || i === data.length - 1} onClick={() => move(i, 1)}><ArrowDown className="size-4" /></button>
                <button className="icon-btn" aria-label={`Edit ${r.title(item)}`} onClick={() => setEditing(item)}><Pencil className="size-4" /></button>
                <button className="icon-btn hover:text-bad" aria-label={`Delete ${r.title(item)}`} disabled={busy} onClick={() => confirm(`Delete "${r.title(item)}"? This cannot be undone.`) && run(() => api('DELETE', `/admin/${name}/${item._id}`))}><Trash2 className="size-4" /></button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export function SettingsPage() {
  const { data, error } = useLoad('/admin/settings')
  return (
    <>
      <Title>Site content</Title>
      <Problem>{error}</Problem>
      {data && <div className="mt-4"><Form fields={SETTINGS} item={data} onSave={(v) => api('PUT', '/admin/settings', v)} /></div>}
    </>
  )
}

export function MessagesPage() {
  const { data, error, setError, load } = useLoad('/admin/messages')
  const run = (change) => change().then(load, (err) => setError(err.message))
  return (
    <>
      <Title>Messages</Title>
      <Problem>{error}</Problem>
      {data?.length === 0 && <p className="mt-6 text-soft">No messages yet. Anything sent from the contact form shows up here.</p>}
      <ul className="mt-6 space-y-4">
        {data?.map((m) => (
          <li key={m._id} className={`rounded-3xl border bg-card p-5 sm:p-6 ${m.read ? 'border-line' : 'border-accent'}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-medium">{m.name}{!m.read && <span className="ml-2 rounded-full bg-accent px-2.5 py-0.5 text-sm text-on-accent">New</span>}</p>
                <a href={`mailto:${m.email}`} className="wrap-anywhere text-accent-text">{m.email}</a>
                <p className="text-sm text-soft">{new Date(m.createdAt).toLocaleString()}</p>
              </div>
              <div className="flex">
                <button className="icon-btn" aria-label={m.read ? 'Mark as unread' : 'Mark as read'} onClick={() => run(() => api('PATCH', `/admin/messages/${m._id}`, { read: !m.read }))}>{m.read ? <Mail className="size-4" /> : <MailOpen className="size-4" />}</button>
                <button className="icon-btn hover:text-bad" aria-label="Delete message" onClick={() => confirm(`Delete the message from ${m.name}?`) && run(() => api('DELETE', `/admin/messages/${m._id}`))}><Trash2 className="size-4" /></button>
              </div>
            </div>
            <p className="mt-3 wrap-anywhere whitespace-pre-line">{m.message}</p>
          </li>
        ))}
      </ul>
    </>
  )
}

export function AccountPage() {
  const [state, setState] = useState({})
  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    try {
      const { token } = await api('PUT', '/admin/password', Object.fromEntries(new FormData(form)))
      session.set(token)
      form.reset()
      setState({ ok: 'Password changed. Other devices are signed out.' })
    } catch (err) {
      setState({ error: err.message })
    }
  }
  return (
    <>
      <Title>Change password</Title>
      <form onSubmit={submit} className="card mt-6 max-w-md space-y-5 p-6 sm:p-8">
        <label className="block"><span className="mb-1.5 block font-medium">Current password</span>
          <input className="field" type="password" name="currentPassword" required autoComplete="current-password" /></label>
        <label className="block"><span className="mb-1.5 block font-medium">New password</span>
          <input className="field" type="password" name="newPassword" required minLength={10} maxLength={72} autoComplete="new-password" />
          <span className="mt-1.5 block text-sm text-soft">At least 10 characters</span></label>
        <button className="btn btn-solid">Change password</button>
        <p role="status" className={state.error ? 'text-bad' : 'text-good'}>{state.error || state.ok}</p>
      </form>
    </>
  )
}
