import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle } from 'lucide-react'
import { process as steps } from '../data'

export default function Process() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = steps[activeIndex]

  return (
    <section className="flex flex-col lg:flex-row min-h-screen lg:h-screen pt-16 lg:pt-0">
      <div className="flex lg:flex-col overflow-x-auto lg:overflow-x-hidden lg:overflow-y-auto custom-scroll lg:w-[22rem] lg:shrink-0 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#0a0a0a]">
        {steps.map((item, i) => {
          const isActive = i === activeIndex
          return (
            <button
              key={item.step}
              onClick={() => setActiveIndex(i)}
              className={`relative shrink-0 text-left px-6 lg:px-10 py-6 lg:py-10 border-r lg:border-r-0 lg:border-b border-white/5 transition-colors duration-300 ${
                isActive ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="process-indicator"
                  className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary"
                />
              )}
              <span className="flex items-center gap-3 text-[10px] font-mono tracking-[0.25em] text-gray-500">
                {String(item.step).padStart(3, '0')}
                <span className="text-gray-600">{item.duration}</span>
              </span>
              <span
                className={`block mt-3 text-lg lg:text-2xl font-semibold uppercase leading-tight transition-colors duration-300 ${
                  isActive ? 'text-white' : 'text-white/20'
                }`}
              >
                {item.title}
              </span>
            </button>
          )
        })}
      </div>

      <div className="relative flex-1 overflow-y-auto custom-scroll bg-[#0a0a0a]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.step}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="px-8 sm:px-12 lg:px-16 py-12 lg:py-16 max-w-4xl"
          >
            <div className="flex items-center gap-4">
              <p className="text-xs font-mono tracking-widest text-gray-500">
                /{String(active.step).padStart(3, '0')}
              </p>
              <span className="border border-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
                {active.duration}
              </span>
            </div>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-tight leading-[1.05]">
              {active.title}
            </h1>

            <p className="mt-6 text-gray-400 text-base sm:text-lg leading-relaxed max-w-2xl">
              {active.description}
            </p>

            <div className="mt-12 pt-6 border-t border-white/10 grid gap-12 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-gray-500">
                  Activities
                </p>
                <ul className="mt-6 flex flex-col gap-5">
                  {active.activities.map((activity, i) => (
                    <motion.li
                      key={activity}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                      className="flex items-start gap-4"
                    >
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span className="text-lg font-semibold text-white">{activity}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-gray-500">
                  Deliverables
                </p>
                <ul className="mt-6 flex flex-col gap-5">
                  {active.deliverables.map((deliverable, i) => (
                    <motion.li
                      key={deliverable}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.2 + i * 0.07 }}
                      className="flex items-start gap-4"
                    >
                      <CheckCircle size={16} className="mt-1.5 text-primary shrink-0" />
                      <span className="text-lg text-gray-300">{deliverable}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}