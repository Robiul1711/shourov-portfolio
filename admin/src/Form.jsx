import { Plus, Trash2, Upload } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { asset, uploadFile } from './api'

const SPLIT = { tags: ',', lines: '\n' }
const EMPTY = { checkbox: false, number: 0, gallery: [], stats: [] }

function toForm(fields, item) {
  return Object.fromEntries(fields.filter((f) => f.name).map((f) => {
    const value = item[f.name] ?? EMPTY[f.type] ?? ''
    return [f.name, SPLIT[f.type] && Array.isArray(value) ? value.join(f.type === 'tags' ? ', ' : '\n') : value]
  }))
}
function fromForm(fields, values) {
  return Object.fromEntries(fields.filter((f) => f.name).map((f) => {
    const value = values[f.name]
    if (SPLIT[f.type]) return [f.name, value.split(SPLIT[f.type]).map((s) => s.trim()).filter(Boolean)]
    if (f.type === 'number') return [f.name, Number(value) || 0]
    if (f.type === 'stats') return [f.name, value.filter((s) => s.value || s.label)]
    return [f.name, value]
  }))
}

function UploadButton({ accept, label, onDone, onBusy }) {
  const input = useRef(null)
  const [state, setState] = useState({})
  async function pick(event) {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file) return
    setState({ busy: true })
    onBusy(1)
    try {
      onDone(await uploadFile(file))
      setState({})
    } catch (err) {
      setState({ error: err.message })
    } finally {
      onBusy(-1)
    }
  }
  return (
    <span>
      <input ref={input} type="file" accept={accept} onChange={pick} hidden />
      <button type="button" className="btn btn-line" disabled={state.busy} onClick={() => input.current.click()}>
        <Upload className="size-4" /> {state.busy ? 'Uploading…' : label}
      </button>
      {state.error && <span role="alert" className="mt-2 block text-bad">{state.error}</span>}
    </span>
  )
}

const IMAGES = 'image/jpeg,image/png,image/webp,image/gif,image/avif'

function Control({ f, id, value, onChange, onBusy }) {
  const common = { id, className: 'field', value, onChange: (e) => onChange(e.target.value) }
  switch (f.type) {
    case 'textarea':
      return <textarea {...common} rows={5} />
    case 'lines':
      return <textarea {...common} rows={6} />
    case 'select':
      return <select {...common}>{f.options.map((o) => <option key={o} value={o}>{o[0].toUpperCase() + o.slice(1)}</option>)}</select>
    case 'color':
      return <input {...common} type="color" className="h-11 w-24 rounded-2xl border border-line bg-raised p-1" />
    case 'number':
      return <input {...common} type="number" min={f.min} max={f.max} />
    case 'image':
    case 'file':
      return (
        <div className="flex flex-wrap items-center gap-4">
          {value && (f.type === 'image'
            ? <img src={asset(value)} alt="" className="h-24 rounded-2xl border border-line object-cover" />
            : <a href={asset(value)} target="_blank" rel="noreferrer" className="text-accent-text underline">Open current file</a>)}
          <UploadButton accept={f.type === 'image' ? IMAGES : 'application/pdf'} label={value ? 'Replace' : 'Upload'} onDone={onChange} onBusy={onBusy} />
          {value && <button type="button" className="btn btn-line" onClick={() => onChange('')}>Remove</button>}
        </div>
      )
    case 'gallery':
      return (
        <div className="flex flex-wrap items-center gap-3">
          {value.map((url) => (
            <div key={url} className="relative">
              <img src={asset(url)} alt="" className="h-24 rounded-2xl border border-line object-cover" />
              <button type="button" aria-label="Remove screenshot" className="icon-btn absolute top-1 right-1 bg-card/90" onClick={() => onChange((v) => v.filter((u) => u !== url))}><Trash2 className="size-4" /></button>
            </div>
          ))}
          <UploadButton accept={IMAGES} label="Add screenshot" onDone={(url) => onChange((v) => [...v, url])} onBusy={onBusy} />
        </div>
      )
    case 'stats': {
      const edit = (i, key, text) => onChange(value.map((s, n) => (n === i ? { ...s, [key]: text } : s)))
      return (
        <div className="space-y-2">
          {value.map((s, i) => (
            <div key={i} className="flex gap-2">
              <input className="field max-w-28" aria-label="Number" placeholder="8+" maxLength={20} value={s.value} onChange={(e) => edit(i, 'value', e.target.value)} />
              <input className="field" aria-label="Label" placeholder="Products shipped" maxLength={40} value={s.label} onChange={(e) => edit(i, 'label', e.target.value)} />
              <button type="button" className="icon-btn" aria-label="Remove number" onClick={() => onChange(value.filter((_, n) => n !== i))}><Trash2 className="size-4" /></button>
            </div>
          ))}
          <button type="button" className="btn btn-line" onClick={() => onChange([...value, { value: '', label: '' }])}><Plus className="size-4" /> Add number</button>
        </div>
      )
    }
    default:
      return <input {...common} type={f.type ?? 'text'} required={f.required} />
  }
}

export default function Form({ fields, item, onSave, onCancel }) {
  const [values, setValues] = useState(() => toForm(fields, item))
  const [dirty, setDirty] = useState(false)
  const [uploads, setUploads] = useState(0)
  const [state, setState] = useState({})

  useEffect(() => {
    if (!dirty) return
    const warn = (e) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  // next is a value, or a function of the current value
  const set = (name, next) => {
    setValues((v) => ({ ...v, [name]: typeof next === 'function' ? next(v[name]) : next }))
    setDirty(true)
    setState({})
  }
  async function submit(event) {
    event.preventDefault()
    setState({ saving: true })
    try {
      await onSave(fromForm(fields, values))
      setDirty(false)
      setState({ saved: true })
    } catch (err) {
      setState({ error: err.message })
    }
  }

  return (
    <form onSubmit={submit} className="card max-w-4xl px-5 pt-6 sm:px-8 sm:pt-8">
      <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        {fields.map((f) => {
          if (f.heading) return <h2 key={f.heading} className="mt-4 border-b border-line pb-3 text-2xl font-semibold tracking-tight first:mt-0 sm:col-span-2">{f.heading}</h2>
          const id = `field-${f.name}`
          if (f.type === 'checkbox') {
            return (
              <label key={f.name} className="flex min-h-10 items-center gap-3 sm:col-span-2">
                <input type="checkbox" className="size-5 accent-accent" checked={values[f.name]} onChange={(e) => set(f.name, e.target.checked)} /> {f.label}
              </label>
            )
          }
          return (
            <div key={f.name} className={f.half ? '' : 'sm:col-span-2'}>
              <label htmlFor={id} className="mb-1.5 block font-medium">{f.label}</label>
              <Control f={f} id={id} value={values[f.name]} onChange={(v) => set(f.name, v)} onBusy={(n) => setUploads((u) => u + n)} />
              {f.hint && <p className="mt-1.5 text-sm text-soft">{f.hint}</p>}
            </div>
          )
        })}
      </div>
      <div className="sticky bottom-0 mt-8 flex flex-wrap items-center gap-3 border-t border-line bg-card py-4">
        <button className="btn btn-solid" disabled={state.saving || uploads > 0}>{state.saving ? 'Saving…' : 'Save'}</button>
        {onCancel && <button type="button" className="btn btn-line" onClick={() => (!dirty || confirm('Discard your changes?')) && onCancel()}>Cancel</button>}
        <p role="status" className={state.error ? 'text-bad' : 'text-good'}>{state.error || (state.saved && 'Saved. The site is updated.')}</p>
      </div>
    </form>
  )
}
