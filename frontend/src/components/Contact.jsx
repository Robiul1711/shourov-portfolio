import { Check, Copy, LoaderCircle, MapPin, Phone, Send } from 'lucide-react'
import { useState } from 'react'
import { sendMessage } from '../api'
import { CONTACT } from '../content'
import { usePortfolio } from '../data'
import { Magnetic, Reveal, RisingText } from '../motion'
import Socials from './Socials'

function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard blocked: the address is still a normal link */ }
  }
  return (
    <button type="button" onClick={copy} className="icon-btn border border-ink/15" aria-label={copied ? 'Email copied' : 'Copy email address'}>
      {copied ? <Check className="size-4 text-lime" /> : <Copy className="size-4" />}
    </button>
  )
}

const input = 'peer w-full border-0 border-b border-ink/25 bg-transparent px-0 pt-7 pb-3 text-lg outline-none'

/** Underlined field: the label moves up and a gradient line draws itself on focus. */
function Field({ label, area, ...props }) {
  const Tag = area ? 'textarea' : 'input'
  return (
    <label className="relative block">
      <Tag placeholder=" " className={`${input} ${area ? 'min-h-36 resize-y' : ''}`} {...props} />
      <span className="pointer-events-none absolute top-0 left-0 text-sm text-soft transition-all duration-300 peer-placeholder-shown:top-7 peer-placeholder-shown:text-lg peer-focus:top-0 peer-focus:text-sm peer-focus:text-accent-text">{label}</span>
      <span aria-hidden="true" className={`absolute left-0 h-0.5 w-full origin-left scale-x-0 bg-linear-to-r from-accent to-violet transition-transform duration-500 peer-focus:scale-x-100 ${area ? 'bottom-1.5' : 'bottom-0'}`} />
    </label>
  )
}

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

  return (
    <section id="contact" className="section">
      <RisingText text={CONTACT.title} className="font-display max-w-5xl text-[clamp(2.1rem,6.4vw,5.25rem)] leading-[1.04] font-medium tracking-[-0.055em]" />
      <div className="mt-14 grid gap-x-20 gap-y-14 lg:grid-cols-[1fr_1.15fr]">
        <Reveal>
          <p className="max-w-[40ch] text-xl leading-relaxed text-soft">{CONTACT.text}</p>
          <div className="mt-10 space-y-5 text-lg">
            {s.email && (
              <p className="flex items-center gap-3">
                <a href={`mailto:${s.email}`} className="link-line font-medium wrap-anywhere sm:text-2xl">{s.email}</a>
                <CopyEmail email={s.email} />
              </p>
            )}
            {s.phone && <p><a href={`tel:${s.phone.replace(/[^+\d]/g, '')}`} className="inline-flex min-h-11 items-center gap-3"><Phone className="size-5 text-accent" /> <span className="link-line">{s.phone}</span></a></p>}
            {s.location && <p className="flex items-center gap-3"><MapPin className="size-5 text-accent" /> {s.location}</p>}
          </div>
          <div className="mt-8"><Socials /></div>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} className="edge space-y-7 rounded-[2rem] bg-card/80 p-6 sm:p-10">
            <div className="grid gap-7 sm:grid-cols-2">
              <Field label="Name" name="name" required maxLength={100} autoComplete="name" />
              <Field label="Email" name="email" type="email" required maxLength={150} autoComplete="email" />
            </div>
            <Field label="Message" name="message" area required maxLength={5000} />
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Magnetic>
                <button className="btn btn-solid px-8 disabled:opacity-60" disabled={state.status === 'sending'}>
                  {state.status === 'sending' ? <>Sending… <LoaderCircle className="size-4 animate-spin" /></> : <>Send message <Send className="size-4" /></>}
                </button>
              </Magnetic>
              <p role="status" className={state.status === 'error' ? 'text-rose-400' : 'text-lime'}>
                {state.status === 'sent' && 'Message sent. Thank you!'}
                {state.status === 'error' && state.message}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
