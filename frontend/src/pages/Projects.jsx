import { Plus, Search, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import { usePageTitle, usePortfolio } from '../data'
import { RisingText } from '../motion'

const PAGE = 9

/** Every word must appear somewhere in the project, so "django stripe" finds projects using both. */
function matches(project, query) {
  const text = [project.title, project.summary, project.category, project.role, ...project.technologies].join(' ').toLowerCase()
  return query.toLowerCase().split(/\s+/).every((word) => text.includes(word))
}

export default function Projects() {
  usePageTitle('Projects')
  const { projects } = usePortfolio()
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(PAGE)
  const input = useRef(null)
  const grid = useRef(null)
  const categories = ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))]
  const found = projects.filter((p) => (filter === 'All' || p.category === filter) && matches(p, query.trim()))
  const shown = found.slice(0, limit)
  const many = projects.length > PAGE

  // After "Load more", keyboard users continue from the first new card
  useEffect(() => {
    if (limit > PAGE) grid.current.children[limit - PAGE]?.querySelector('a')?.focus({ preventScroll: true })
  }, [limit])

  function change(set, value) {
    set(value)
    setLimit(PAGE)
  }
  function clear() {
    change(setQuery, '')
    setFilter('All')
    input.current?.focus()
  }

  return (
    <main>
      <div className="wrap pt-14 sm:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <RisingText as="h1" text="Projects" className="font-display text-[clamp(2.6rem,8vw,6.5rem)] leading-none font-medium tracking-[-0.06em]" />
          {many && (
            <div role="search" className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-soft" />
              <input
                ref={input}
                className="field rounded-full border-line bg-card px-12"
                aria-label="Search projects"
                placeholder="Name or technology"
                enterKeyHint="search"
                value={query}
                onChange={(e) => change(setQuery, e.target.value)}
              />
              {query && (
                <button className="icon-btn absolute top-1/2 right-1 -translate-y-1/2" aria-label="Clear search" onClick={() => { change(setQuery, ''); input.current.focus() }}>
                  <X className="size-4" />
                </button>
              )}
            </div>
          )}
        </div>
        {categories.length > 2 && (
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c}
                aria-pressed={c === filter}
                onClick={() => change(setFilter, c)}
                className="btn btn-line min-h-11 px-5 aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="wrap min-h-[50dvh] py-12">
        <ul ref={grid} className={`grid gap-x-6 gap-y-14 md:grid-cols-2 ${many ? 'xl:grid-cols-3' : ''}`}>
          {shown.map((p) => <li key={p._id}><ProjectCard project={p} /></li>)}
        </ul>
        {!projects.length && <p className="text-lg text-soft">No projects published yet.</p>}
        {projects.length > 0 && !found.length && (
          <div className="card flex flex-col items-center gap-5 px-6 py-16 text-center">
            <p className="text-xl wrap-anywhere">No projects match{query.trim() && ` “${query.trim()}”`}{filter !== 'All' && ` in ${filter}`}.</p>
            <button className="btn btn-solid" onClick={clear}>Show all projects</button>
          </div>
        )}
        {many && (
          <div className="mt-10 flex flex-col items-center gap-4">
            {found.length > limit && <button className="btn btn-solid px-8" onClick={() => setLimit(limit + PAGE)}><Plus className="size-4" /> Load more</button>}
            <p role="status" className="text-soft">{found.length > 0 && `Showing ${shown.length} of ${found.length}`}</p>
          </div>
        )}
      </div>
    </main>
  )
}
