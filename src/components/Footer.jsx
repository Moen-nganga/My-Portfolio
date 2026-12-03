import { Link } from 'react-router-dom'
import { Mail, Send, MessageCircle, GitBranch } from 'lucide-react'
import { personalInfo } from '../data'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Work Done', to: '/work' },
  { label: 'Skills', to: '/skills' },
  { label: 'Process', to: '/process' },
  { label: 'Contact Me', to: '/contact' },
]

const socialLinks = [
  { icon: GitBranch, href: personalInfo.github, label: 'GitHub' },
  { icon: Send, href: personalInfo.telegram, label: 'Telegram' },
  { icon: MessageCircle, href: personalInfo.reddit, label: 'Reddit' },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 px-6 sm:px-10 lg:px-14">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div className="flex flex-col gap-4">
            <span className="font-semibold text-white">{personalInfo.name}</span>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">{personalInfo.bio}</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-gray-500">Available for work</span>
            </div>
          </div>

          <div>
            <p className="text-white font-semibold text-sm mb-4">Quick Links</p>
            <div className="flex flex-col gap-2">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-gray-500 hover:text-white text-sm transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-white font-semibold text-sm mb-4">Contact</p>
            <div className="flex flex-col gap-2">
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-gray-500 hover:text-white text-sm transition-colors duration-200"
              >
                {personalInfo.email}
              </a>
              <span className="text-gray-500 text-sm">{personalInfo.location}</span>
              <span className="text-gray-500 text-sm">{personalInfo.timezone}</span>
            </div>

            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map(social => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:border-primary/50 hover:text-primary flex items-center justify-center text-gray-500 transition-colors duration-200"
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-gray-600 text-sm">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </span>
          <span className="text-gray-600 text-sm">Built with React + Tailwind CSS</span>
        </div>
      </div>
    </footer>
  )
}