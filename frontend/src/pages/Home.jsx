import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import About from '../components/About'
import Contact from '../components/Contact'
import Divider from '../components/Divider'
import Experience from '../components/Experience'
import Expertise from '../components/Expertise'
import Hero from '../components/Hero'
import ProjectCard, { ProjectCase } from '../components/ProjectCard'
import { usePageTitle, usePortfolio } from '../data'
import { Magnetic, Reveal, RisingText } from '../motion'

function Work() {
  const { projects } = usePortfolio()
  if (!projects.length) return null
  // Projects with a screenshot become full cases, featured ones first; the others form a row below
  const cases = projects.filter((p) => p.image).sort((a, b) => b.featured - a.featured).slice(0, 4)
  const rest = projects.filter((p) => !cases.includes(p)).slice(0, 3)
  return (
    <section id="projects" className="section">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <RisingText text="Featured projects" className="heading" />
        <Magnetic><Link to="/projects" className="btn btn-line">All projects <ArrowRight className="size-4" /></Link></Magnetic>
      </div>
      <div className="space-y-20 sm:space-y-32">
        {cases.map((p, i) => <ProjectCase key={p._id} project={p} index={i} />)}
      </div>
      {rest.length > 0 && (
        <div className={`grid gap-x-6 gap-y-14 md:grid-cols-2 ${cases.length ? 'mt-20 sm:mt-36' : ''} ${rest.length === 3 ? 'lg:grid-cols-[1.25fr_1fr_1fr]' : ''}`}>
          {rest.map((p, i) => <Reveal key={p._id} delay={i * 0.1}><ProjectCard project={p} /></Reveal>)}
        </div>
      )}
    </section>
  )
}

export default function Home() {
  usePageTitle()
  return <main><Hero /><Divider /><About /><Divider /><Expertise /><Work /><Divider /><Experience /><Divider /><Contact /></main>
}
