import { useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import { usePageTitle, usePortfolio } from '../data'

export default function Projects() {
  usePageTitle('Projects')
  const { projects } = usePortfolio()
  const [filter, setFilter] = useState('All')
  const categories = ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))]
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  return (
    <main className="wrap min-h-[70dvh] py-16">
      <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">Projects</h1>
      {categories.length > 2 && (
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              aria-pressed={c === filter}
              onClick={() => setFilter(c)}
              className={`min-h-11 rounded-full border px-4 transition ${c === filter ? 'border-accent bg-accent/15 text-accent' : 'border-line text-soft hover:text-slate-100'}`}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {shown.map((p) => <ProjectCard key={p._id} project={p} />)}
      </div>
      {!shown.length && <p className="text-lg text-soft">No projects published yet.</p>}
    </main>
  )
}
