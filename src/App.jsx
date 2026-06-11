import { useEffect } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Work from './components/Work'
import Projects from './components/Projects'
import Articles from './components/Articles'
import Extras from './components/Extras'
import Contact from './components/Contact'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in')
          observer.unobserve(e.target)
        }
      }),
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-[#e0e0e0]" style={{ fontFamily: "'JetBrains Mono', 'Space Mono', monospace" }}>
      <Nav />
      <main>
        <Hero />
        <About />
        <Education />
        <Work />
        <Projects />
        <Articles />
        <Extras />
        <Contact />
      </main>
      <footer className="border-t border-[#1a1a1a] py-6 px-4 sm:px-6 text-center">
        <p className="text-[11px] text-[#444]">© {new Date().getFullYear()} Nuwani Fonseka. All rights reserved.</p>
      </footer>
      <ScrollToTop />
    </div>
  )
}
