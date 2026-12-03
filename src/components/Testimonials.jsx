import { motion } from 'framer-motion'

const testimonials = [
  {
    name: "Martin Yardley.",
    role: "Senior Accountant",
    text: "Moen helped me build an automation tool that does pretty much 90% of my work. Clean code, delivered promptly and on time, and there was great communication throughout the entire process.",
    rating: 5,
  },
  {
    name: "Cheryl Brandon.",
    role: "Startup Founder",
    text: "Working with Moen was a great experience. He understood exactly what I needed and built a responsive site that looks amazing on all devices.",
    rating: 5,
  },
  {
    name: "Aisha Mwajuma.",
    role: "Inventory Manager",
    text: "Moen built our internal dashboard in React and it turned out fantastic. Very professional, detail-oriented and easy to work with.",
    rating: 5,
  },
]

function TestimonialRow({ item, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
      className="grid gap-8 lg:gap-10 py-12 border-t border-white/10 lg:grid-cols-[3rem_minmax(0,1.6fr)_minmax(0,1fr)]"
    >
      <span className="hidden lg:block text-[11px] font-mono tracking-widest text-gray-600 pt-2">
        {String(index + 1).padStart(2, '0')}
      </span>

      <blockquote className="text-xl sm:text-2xl lg:text-3xl font-medium leading-snug text-white">
        <span className="text-primary">“</span>
        {item.text}
        <span className="text-primary">”</span>
      </blockquote>

      <div className="flex flex-col justify-between gap-8">
        <div className="flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
          {Array.from({ length: item.rating }).map((_, j) => (
            <span key={j} className="text-yellow-400 text-sm">★</span>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20">
            <span className="text-primary font-semibold">{item.name.charAt(0)}</span>
          </div>
          <div>
            <p className="text-white font-semibold">{item.name}</p>
            <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-widest text-gray-500">
              {item.role}
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function Testimonials() {
  return (
    <section className="px-6 sm:px-10 lg:px-14 pt-24 lg:pt-14 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-14 flex flex-col gap-6"
      >
        <p className="text-xs font-mono tracking-widest text-gray-500">
          /Reviews and ratings ({String(testimonials.length).padStart(2, '0')})
        </p>
        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-semibold tracking-tight leading-[0.95]">
          Client <span className="text-primary">/</span>Reviews.
        </h1>
        <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl">
          What clients say about working with me.
        </p>
      </motion.div>

      <div className="border-b border-white/10">
        {testimonials.map((item, i) => (
          <TestimonialRow key={item.name} item={item} index={i} />
        ))}
      </div>
    </section>
  )
}