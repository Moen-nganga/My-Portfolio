import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { skillCategories } from '../data'

export default function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0].id)
  const activeIndex = skillCategories.findIndex(c => c.id === activeId)
  const active = skillCategories[activeIndex]

  return (
    <section className="flex flex-col lg:flex-row min-h-screen lg:h-screen pt-16 lg:pt-0">
      <div className="flex lg:flex-col overflow-x-auto lg:overflow-x-hidden lg:overflow-y-auto custom-scroll lg:w-[22rem] lg:shrink-0 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#0a0a0a]">
        {skillCategories.map((category, i) => {
          const isActive = category.id === activeId
          return (
            <button
              key={category.id}
              onClick={() => setActiveId(category.id)}
              className={`relative shrink-0 text-left px-6 lg:px-10 py-6 lg:py-12 border-r lg:border-r-0 lg:border-b border-white/5 transition-colors duration-300 ${
                isActive ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="skill-indicator"
                  className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary"
                />
              )}
              <span className="block text-[10px] font-mono tracking-[0.25em] text-gray-500">
                {String(i + 1).padStart(3, '0')}
              </span>
              <span
                className={`block mt-3 text-xl lg:text-3xl font-semibold uppercase leading-tight transition-colors duration-300 ${
                  isActive ? 'text-white' : 'text-white/20'
                }`}
              >
                {category.title}
              </span>
            </button>
          )
        })}
      </div>

      <div className="relative flex-1 overflow-y-auto custom-scroll bg-[#0a0a0a]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="px-8 sm:px-12 lg:px-16 py-12 lg:py-16 max-w-4xl"
          >
            <p className="text-xs font-mono tracking-widest text-gray-500">
              /{String(activeIndex + 1).padStart(3, '0')}
            </p>

            <h1 className="mt-6 text-5xl sm:text-6xl lg:text-8xl font-semibold tracking-tight">
              {active.title}
            </h1>

            <p className="mt-6 text-gray-400 text-base sm:text-lg leading-relaxed max-w-2xl">
              {active.description}
            </p>

            <div className="mt-12 pt-6 border-t border-white/10">
              <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-gray-500">
                Tools and technologies
              </p>
            </div>

            <ul className="mt-8 flex flex-col gap-8">
              {active.items.map((item, i) => (
                <motion.li
                  key={item.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                  className="flex items-start gap-4"
                >
                  <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-white">{item.name}</h3>
                    {item.description && (
                      <p className="mt-1 text-gray-400 leading-relaxed">{item.description}</p>
                    )}
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}