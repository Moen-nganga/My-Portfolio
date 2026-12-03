import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="bg-[#0a0a0a] text-white min-h-screen">
        <Sidebar />
        <main className="lg:pl-[19rem]">
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/work" element={<Projects />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/process" element={<Process />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}