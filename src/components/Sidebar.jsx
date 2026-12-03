import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { personalInfo } from '../data'

const navLinks = [
  { label: 'Home', to: '/', end: true },
  { label: 'Work Done', to: '/work' },
  { label: 'Skills', to: '/skills' },
  { label: 'Process', to: '/process' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact Me', to: '/contact' },
]

function PanelContent({ onNavigate }) {
  return (
    <div className="flex flex-col h-full">
      <Link
        to="/contact"
        onClick={onNavigate}
        className="flex items-center justify-between bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-6 h-[72px] shrink-0 transition-colors duration-200"
      >
        Hire Me
        <ArrowUpRight size={16} />
      </Link>

      <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-10">
        <div className="flex items-center gap-3">
          <div className="flex items-end gap-[3px] h-4">
            <span className="w-[3px] h-full bg-green-400 animate-pulse" />
            <span className="w-[3px] h-3/4 bg-green-400 animate-pulse [animation-delay:150ms]" />
            <span className="w-[3px] h-full bg-green-400 animate-pulse [animation-delay:300ms]" />
            <span className="w-[3px] h-2/3 bg-green-400 animate-pulse [animation-delay:450ms]" />
          </div>
          <p className="text-xs leading-snug text-gray-400">
            Open to <span className="text-white">new projects</span>
            <br />
            and opportunities
          </p>
        </div>

        <nav className="flex flex-col gap-6">
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={onNavigate}
              className={({ isActive }) =>
                `group flex items-center gap-3 text-[15px] font-semibold transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-white/60 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>/{link.label}</span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full bg-primary transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="px-6 py-6 border-t border-white/10 flex flex-col gap-2 shrink-0">
        <div className="flex gap-[3px] mb-3">
          {Array.from({ length: 18 }).map((_, i) => (
            <span key={i} className="w-px h-3 bg-white/20" />
          ))}
        </div>
        <a
          href={`mailto:${personalInfo.email}`}
          className="text-sm font-semibold text-white hover:text-primary transition-colors break-all"
        >
          {personalInfo.email}
        </a>
        <p className="text-xs text-gray-500">{personalInfo.location}</p>
      </div>
    </div>
  )
}

export default function Sidebar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <aside className="hidden lg:flex fixed top-0 left-0 bottom-0 z-50 w-[19rem] bg-black border-r border-white/10">
        <div className="w-12 shrink-0 border-r border-white/10 flex items-center justify-center">
          <span className="[writing-mode:vertical-rl] rotate-180 text-xs tracking-[0.3em] text-gray-500 font-semibold select-none">
            (m)oen®
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <PanelContent />
        </div>
      </aside>

      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 h-16 bg-black/90 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-5">
        <Link to="/" className="text-sm font-bold tracking-wide text-white">
          {personalInfo.name}®
        </Link>
        <button
          onClick={() => setOpen(!open)}
          className="text-gray-400 hover:text-white"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {open && (
        <div className="lg:hidden fixed inset-0 z-40 pt-16 bg-black">
          <PanelContent onNavigate={() => setOpen(false)} />
        </div>
      )}
    </>
  )
}