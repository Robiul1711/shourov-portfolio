import { Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState } from 'react'
import { sendMessage } from '../api'
import { usePortfolio } from '../data'
import Reveal from './Reveal'

export default function Contact() {
  const { settings: s } = usePortfolio()
  const [state, setState] = useState({ status: 'idle' })

  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setState({ status: 'sending' })
    try {
      await sendMessage(Object.fromEntries(new FormData(form)))
      form.reset()
      setState({ status: 'sent' })
    } catch (err) {
      setState({ status: 'error', message: err.message })
    }
  }

  const details = [
    [Mail, s.email, `mailto:${s.email}`],
    [Phone, s.phone, `tel:${s.phone?.replace(/[^+\d]/g, '')}`],
    [MapPin, s.location],
  ].filter(([, value]) => value)

  return (
    <section id="contact" className="wrap py-24">
      <Reveal className="grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Let’s build something</h2>
          <p className="mt-4 max-w-md text-lg text-soft">Have a project or a role in mind? Send a message and it lands straight in my inbox.</p>
          <ul className="mt-8 space-y-4">
            {details.map(([Icon, value, href]) => (
              <li key={value} className="flex items-center gap-4">
                <Icon className="size-5 shrink-0 text-accent" />
                {href ? <a href={href} className="wrap-anywhere hover:text-accent">{value}</a> : value}
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={submit} className="card space-y-5 p-6 sm:p-8">
          <label className="block"><span className="mb-2 block text-sm text-soft">Name</span>
            <input className="field" name="name" required maxLength={100} autoComplete="name" /></label>
          <label className="block"><span className="mb-2 block text-sm text-soft">Email</span>
            <input className="field" name="email" type="email" required maxLength={150} autoComplete="email" /></label>
          <label className="block"><span className="mb-2 block text-sm text-soft">Message</span>
            <textarea className="field resize-y" name="message" rows={5} required maxLength={5000} /></label>
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <button className="btn btn-solid w-full disabled:opacity-60" disabled={state.status === 'sending'}>
            {state.status === 'sending' ? 'Sending…' : 'Send message'} <Send className="size-4" />
          </button>
          <p role="status" className={state.status === 'error' ? 'text-rose-400' : 'text-emerald-400'}>
            {state.status === 'sent' && 'Message sent. Thank you!'}
            {state.status === 'error' && state.message}
          </p>
        </form>
      </Reveal>
    </section>
  )
}
