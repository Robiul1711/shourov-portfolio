import { MotionConfig } from 'framer-motion'
import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import BackToTop from './components/BackToTop'
import Footer from './components/Footer'
import Header from './components/Header'
import { PortfolioProvider } from './data'
import './index.css'
import { spotlight } from './motion'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Project from './pages/Project'
import Projects from './pages/Projects'

function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])
  return null
}

document.addEventListener('pointermove', spotlight, { passive: true })

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="lights" aria-hidden="true"><i /><i /></div>
        <PortfolioProvider>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<Project />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
          <BackToTop />
          <ScrollManager />
        </PortfolioProvider>
      </BrowserRouter>
    </MotionConfig>
  </StrictMode>,
)
