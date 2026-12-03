import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PaperAirplaneIcon } from '@heroicons/react/24/outline'
import { personalInfo, stats } from '../data'

const stripes = {
  backgroundImage:
    'repeating-linear-gradient(125deg, #050505 0px, #050505 34px, #7f1d1d 34px, #b91c1c 38px, #ef4444 38px, #f97316 41px, #fcd34d 41px, #fff7ed 43px, #f97316 43px, #7f1d1d 46px, #0a0a0a 46px, #0a0a0a 96px)',
  maskImage: 'linear-gradient(to left, black 15%, transparent 80%)',
  WebkitMaskImage: 'linear-gradient(to left, black 15%, transparent 80%)',
}

function useNairobiTime() {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const date = now.toLocaleDateString('en-US', {
    timeZone: 'Africa/Nairobi',
    month: 'long',
    day: '2-digit',
  })
  const time = now.toLocaleTimeString('en-US', {
    timeZone: 'Africa/Nairobi',
    hour: '2-digit',
    minute: '2-digit',
  })

  return `${date}, ${time}`
}

export default function Hero() {
  const localTime = useNairobiTime()

  return (
    <section className="relative min-h-screen overflow-hidden flex flex-col justify-between px-6 sm:px-10 lg:px-14 pt-24 lg:pt-10 pb-10">
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="absolute inset-0 pointer-events-none"
        style={stripes}
      />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />

      <div className="relative z-10 flex items-start justify-between gap-4 text-xs sm:text-sm">
        <span className="font-semibold text-gray-300">{personalInfo.name}®</span>
        <span className="text-gray-400">
          Local time: <span className="text-white font-semibold">{localTime}</span>
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="relative z-10 flex flex-col gap-8 py-12"
      >
        <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-xl">
          {personalInfo.bio}
        </p>

        <h1 className="text-6xl sm:text-7xl xl:text-[8.5rem] font-medium leading-[0.95] tracking-tight">
          Building
          <br />
          <span className="text-primary">/</span>Digital
          <br />
          Systems.
        </h1>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            to="/work"
            className="inline-flex items-center gap-3 bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-8 py-4 transition-colors duration-200"
          >
            Work
            <ArrowUpRight size={16} />
          </Link>
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center bg-white hover:bg-gray-200 text-black text-sm font-semibold px-8 py-4 transition-colors duration-200"
          >
            Download CV
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border border-white/25 hover:border-white/60 hover:bg-white/5 text-white text-sm font-semibold px-8 py-4 transition-colors duration-200"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
            </svg>
            GitHub
          </a>
          <div className="flex items-center gap-4 sm:ml-2">
            <a
              href={personalInfo.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <PaperAirplaneIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="relative z-10 flex flex-col-reverse gap-8 md:flex-row md:items-end md:justify-between"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-10 gap-y-4">
          {stats.slice(0, 3).map((stat, i) => (
            <div key={i} className="flex flex-col">
              <span className="text-3xl font-semibold text-white">{stat.value}</span>
              <span className="text-xs text-gray-400">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="md:text-right">
          <p className="text-sm font-semibold text-white">{personalInfo.title}</p>
          <p className="text-xs text-gray-400 mt-1">
            Automation-first engineering · {personalInfo.location}
          </p>
        </div>
      </motion.div>
    </section>
  )
}