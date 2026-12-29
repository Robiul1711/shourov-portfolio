import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { asset } from '../api'

/** The uploaded image, or a drawn cover while a project has none. */
export function Cover({ project, className = '' }) {
  if (project.image) {
    return <img src={asset(project.image)} alt={`${project.title} screenshot`} loading="lazy" className={`object-cover object-top ${className}`} />
  }
  return (
    <div
      aria-hidden="true"
      className={`relative flex items-end overflow-hidden bg-[radial-gradient(circle_at_80%_10%,color-mix(in_srgb,var(--accent)_38%,transparent),transparent_60%)] p-6 ${className}`}
    >
      <span className="font-display text-5xl leading-none font-bold tracking-tight text-white/90 sm:text-6xl">{project.title}</span>
    </div>
  )
}

export default function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project.slug}`} className="card group flex h-full flex-col overflow-hidden transition hover:border-accent/60">
      <div className="overflow-hidden border-b border-line">
        <Cover project={project} className="aspect-16/9 w-full transition duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-2xl font-semibold">{project.title}</h3>
          <ArrowUpRight className="mt-1 size-5 shrink-0 text-dim transition group-hover:text-accent" />
        </div>
        <p className="mt-2 text-soft">{project.summary}</p>
        <p className="mt-auto pt-5 font-mono text-sm text-dim">
          {project.technologies.slice(0, 4).join(' · ')}
          {project.technologies.length > 4 && ` +${project.technologies.length - 4}`}
        </p>
      </div>
    </Link>
  )
}
