import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { personalInfo, projects } from '../data'

const cutCorner = {
  clipPath: 'polygon(44px 0, 100% 0, 100% 100%, 0 100%, 0 44px)',
}

function ProjectImage({ src, title }) {
  const [failed, setFailed] = useState(false)

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden bg-[#141414]"
      style={cutCorner}
    >
      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1c1c1c] to-[#0e0e0e]">
          <span className="text-2xl font-semibold text-white/15 text-center px-4">{title}</span>
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-gray-600">
            Photo coming soon
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={title}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      )}
    </div>
  )
}

function ProjectRow({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
      className="group relative grid gap-6 lg:gap-10 py-12 border-t border-white/10 lg:grid-cols-[3rem_minmax(0,1.15fr)_minmax(0,1fr)]"
    >
      <span className="hidden lg:block text-[11px] font-mono tracking-widest text-gray-600 pt-1">
        {String(index + 1).padStart(2, '0')}
      </span>

      <ProjectImage src={project.image} title={project.title} />

      <div className="flex flex-col justify-between gap-8 min-w-0">
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              /{project.title}.
            </h3>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title}`}
              className="shrink-0 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-gray-300 transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-white"
            >
              <ArrowUpRight size={16} />
            </a>
          </div>
          <p className="text-gray-400 leading-relaxed max-w-lg">{project.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {project.tags.map(tag => (
            <span
              key={tag}
              className="border border-white/15 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400"
            >
              {tag}
            </span>
          ))}
          {project.year && (
            <span className="ml-auto text-[11px] font-mono tracking-widest text-gray-600">
              {project.year}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section className="px-6 sm:px-10 lg:px-14 pt-24 lg:pt-14 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-14 flex flex-col gap-6"
      >
        <p className="text-xs font-mono tracking-widest text-gray-500">
          /Selected work ({String(projects.length).padStart(2, '0')})
        </p>
        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-semibold tracking-tight leading-[0.95]">
          Work <span className="text-primary">/</span>Done.
        </h1>
        <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl">
          A collection of tools, platforms and automation projects I have designed and built.
        </p>
      </motion.div>

      <div className="border-b border-white/10">
        {projects.map((project, i) => (
          <ProjectRow key={project.title} project={project} index={i} />
        ))}
      </div>

      <div className="mt-12">
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 border border-white/25 hover:border-white/60 hover:bg-white/5 text-white text-sm font-semibold px-8 py-4 transition-colors duration-200"
        >
          View All on GitHub
          <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  )
}