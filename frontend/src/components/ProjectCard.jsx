import { ArrowUpRight, FolderGit2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProjectVisual from './ProjectVisual'

const Tech = ({ project, count }) => {
  const rest = project.technologies.length - count
  return (
    <ul className="flex flex-wrap gap-2">
      {project.technologies.slice(0, count).map((t) => <li key={t} className="chip">{t}</li>)}
      {rest > 0 && <li className="chip text-soft">+{rest}</li>}
    </ul>
  )
}

/** Links that leave the site. They sit above the stretched link that covers the whole project. */
function Outside({ project: p }) {
  const cls = 'relative z-20 inline-flex min-h-11 items-center gap-1.5 text-accent-text'
  return (
    <>
      {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" className={cls}><span className="link-line">Live site</span><ArrowUpRight className="size-4" /></a>}
      {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noreferrer" className={cls}><span className="link-line">Source code</span><FolderGit2 className="size-4" /></a>}
    </>
  )
}

const Title = ({ project, className }) => (
  <h3 className={`font-display font-medium tracking-[-0.045em] ${className}`}>
    <Link to={`/projects/${project.slug}`} className="transition-colors group-hover:text-accent-text after:absolute after:inset-0 after:z-10 after:content-['']">{project.title}</Link>
  </h3>
)

/** Full-width case: the first is a wide stage, the next ones alternate sides with an overlapping panel. */
export function ProjectCase({ project: p, index }) {
  const meta = [p.category, p.role].filter(Boolean).join(', ')
  const links = (
    <div className="flex flex-wrap items-center gap-x-6">
      <span aria-hidden="true" className="inline-flex min-h-11 items-center gap-1.5 font-medium">Case study <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
      <Outside project={p} />
    </div>
  )
  if (index === 0) {
    return (
      <article className="group relative">
        <ProjectVisual project={p} className="aspect-video" />
        <div className="mt-7 grid gap-x-12 gap-y-5 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Title project={p} className="text-[clamp(2.4rem,7.5vw,6rem)] leading-none" />
            <p className="mt-4 text-soft">{meta}</p>
          </div>
          <div className="space-y-5">
            <p className="text-xl leading-snug sm:text-2xl">{p.summary}</p>
            <Tech project={p} count={7} />
            {links}
          </div>
        </div>
      </article>
    )
  }
  const flip = index % 2 === 0
  return (
    <article className="group relative grid grid-cols-1 items-end lg:grid-cols-12">
      <ProjectVisual project={p} className={`aspect-video lg:row-start-1 ${flip ? 'lg:col-span-8 lg:col-start-5' : 'lg:col-span-8 lg:col-start-1'}`} />
      <div className={`glass relative z-[5] mx-3 -mt-16 space-y-4 rounded-[1.75rem] p-6 sm:p-8 lg:row-start-1 lg:mx-0 lg:mt-0 lg:-mb-10 ${flip ? 'lg:col-span-5 lg:col-start-1' : 'lg:col-span-5 lg:col-start-8'}`}>
        <Title project={p} className="text-[clamp(1.4rem,7.4vw,1.875rem)] leading-tight sm:text-[2.6rem]" />
        <p className="text-soft">{meta}</p>
        <p className="text-lg leading-snug">{p.summary}</p>
        <Tech project={p} count={5} />
        {links}
      </div>
    </article>
  )
}

/** Compact version for the grid on the Projects page and for projects without a screenshot. */
export default function ProjectCard({ project: p }) {
  return (
    <article className="group relative flex h-full flex-col">
      <ProjectVisual project={p} className="aspect-video" />
      <div className="flex flex-1 flex-col gap-3 px-1 pt-5">
        <Title project={p} className="text-2xl" />
        <p className="text-lg leading-snug text-soft">{p.summary}</p>
        <div className="mt-auto space-y-2 pt-2">
          <Tech project={p} count={3} />
          <div className="flex min-h-11 flex-wrap items-center gap-x-6"><Outside project={p} /></div>
        </div>
      </div>
    </article>
  )
}
