import { ArrowLeft, ExternalLink, FolderGit2 } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { asset } from '../api'
import { Cover } from '../components/ProjectCard'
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
    <main className="wrap py-12">
      <Link to="/projects" className="inline-flex min-h-11 items-center gap-2 text-soft hover:text-accent"><ArrowLeft className="size-4" /> All projects</Link>
      <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-6xl">{p.title}</h1>
      <p className="mt-4 max-w-2xl text-xl text-soft">{p.summary}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn btn-solid">Visit site <ExternalLink className="size-4" /></a>}
        {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noreferrer" className="btn btn-line">Source code <FolderGit2 className="size-4" /></a>}
      </div>
      {p.image && <Cover project={p} className="mt-10 w-full rounded-2xl border border-line" />}
      <div className="mt-12 grid gap-12 border-t border-line pt-12 lg:grid-cols-[1fr_17rem]">
        <div className="max-w-[68ch] text-lg leading-relaxed text-soft">
          {p.description && <p className="mb-8 whitespace-pre-line">{p.description}</p>}
          {p.highlights.length > 0 && (
            <>
              <h2 className="mb-5 text-2xl font-semibold text-slate-100">What I did</h2>
              <ul className="list-disc space-y-4 pl-5 marker:text-accent">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            </>
          )}
        </div>
        <dl className="space-y-6">
          {[['Role', p.role], ['Type', p.category]].filter(([, v]) => v).map(([k, v]) => (
            <div key={k}><dt className="text-sm text-dim">{k}</dt><dd className="mt-1 text-lg">{v}</dd></div>
          ))}
          {p.technologies.length > 0 && (
            <div>
              <dt className="text-sm text-dim">Technologies</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {p.technologies.map((t) => <span key={t} className="rounded-lg border border-line bg-panel px-3 py-1.5 text-sm">{t}</span>)}
              </dd>
            </div>
          )}
        </dl>
      </div>
      {p.gallery.length > 0 && (
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {p.gallery.map((url, i) => <img key={url} src={asset(url)} alt={`${p.title} screenshot ${i + 2}`} loading="lazy" className="w-full rounded-2xl border border-line" />)}
        </div>
      )}
    </main>
  )
}
