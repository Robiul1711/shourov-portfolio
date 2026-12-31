import { ArrowLeft, ExternalLink, FolderGit2 } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { asset } from '../api'
import Metrics from '../components/Metrics'
import { Reveal, RisingText } from '../motion'
import { usePageTitle, usePortfolio } from '../data'
import NotFound from './NotFound'

export default function Project() {
  const { slug } = useParams()
  const project = usePortfolio().projects.find((p) => p.slug === slug)
  return project ? <Details p={project} /> : <NotFound />
}

function Details({ p }) {
  usePageTitle(p.title)
  return (
    <main className="wrap pt-8 pb-16">
      <Link to="/projects" className="inline-flex min-h-11 items-center gap-2 text-soft hover:text-ink"><ArrowLeft className="size-4" /> All projects</Link>
      <div className="mt-4 mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <RisingText as="h1" text={p.title} className="font-display text-[clamp(2.4rem,8vw,6.5rem)] leading-[1.02] font-medium tracking-[-0.06em] wrap-anywhere" />
          <p className="mt-4 max-w-2xl text-xl text-soft">{p.summary}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn btn-solid">Visit site <ExternalLink className="size-4" /></a>}
          {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noreferrer" className="btn btn-line">Source code <FolderGit2 className="size-4" /></a>}
        </div>
      </div>
      {p.image && <Reveal className="edge mb-14 rounded-[2rem] bg-[radial-gradient(circle_at_80%_0%,rgb(139_92_246/0.45),transparent_60%),radial-gradient(circle_at_0%_100%,color-mix(in_srgb,var(--accent)_30%,transparent),transparent_55%)] p-3 sm:p-10"><img src={asset(p.image)} alt={`${p.title} screenshot`} className="w-full rounded-2xl" /></Reveal>}
      <div className="grid items-start gap-x-16 gap-y-12 lg:grid-cols-[1fr_22rem]">
        <div className="text-lg leading-relaxed">
          {p.description && <p className="mb-8 max-w-[68ch] whitespace-pre-line text-soft">{p.description}</p>}
          {p.highlights.length > 0 && (
            <>
              <h2 className="heading mb-8">What I did</h2>
              <ul className="max-w-[70ch]">{p.highlights.map((h) => <Reveal as="li" key={h} className="border-t border-line py-6 text-ink/80"><Metrics>{h}</Metrics></Reveal>)}</ul>
            </>
          )}
        </div>
        <dl className="edge space-y-6 rounded-[2rem] bg-card/80 p-6 sm:p-8 lg:sticky lg:top-28">
          {[['Role', p.role], ['Type', p.category]].filter(([, v]) => v).map(([k, v]) => (
            <div key={k}><dt className="text-soft">{k}</dt><dd className="mt-1 text-lg font-medium">{v}</dd></div>
          ))}
          {p.technologies.length > 0 && (
            <div>
              <dt className="text-soft">Technologies</dt>
              <dd className="mt-3 flex flex-wrap gap-2">{p.technologies.map((t) => <span key={t} className="chip">{t}</span>)}</dd>
            </div>
          )}
        </dl>
      </div>
      {p.gallery.length > 0 && (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {p.gallery.map((url, i) => <img key={url} src={asset(url)} alt={`${p.title} screenshot ${i + 2}`} loading="lazy" className="w-full rounded-3xl border border-line" />)}
        </div>
      )}
    </main>
  )
}
