import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { personalInfo } from '../data'

const stripes = {
  backgroundImage:
    'repeating-linear-gradient(125deg, #050505 0px, #050505 34px, #7f1d1d 34px, #b91c1c 38px, #ef4444 38px, #f97316 41px, #fcd34d 41px, #fff7ed 43px, #f97316 43px, #7f1d1d 46px, #0a0a0a 46px, #0a0a0a 96px)',
  maskImage: 'linear-gradient(to left, black 15%, transparent 80%)',
  WebkitMaskImage: 'linear-gradient(to left, black 15%, transparent 80%)',
}

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: personalInfo.email,
    href: `https://mail.google.com/mail/?view=cm&to=${personalInfo.email}`,
  },
  {
    icon: Phone,
    label: 'WhatsApp',
    value: '+254 143 276 404',
    href: 'https://wa.me/254143276404',
  },
  {
    icon: Send,
    label: 'Telegram',
    value: '@moen41',
    href: personalInfo.telegram,
  },
  {
    icon: MessageCircle,
    label: 'Reddit',
    value: 'u/skintyfia44',
    href: personalInfo.reddit,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: personalInfo.location,
    href: null,
  },
]

function MethodRow({ method, index }) {
  const Icon = method.icon

  const content = (
    <>
      <div className="flex items-center gap-5 min-w-0">
        <Icon size={18} className="text-primary shrink-0" />
        <div className="min-w-0">
          <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-gray-500">
            {method.label}
          </p>
          <p className="mt-1 text-base sm:text-lg font-semibold text-white truncate">
            {method.value}
          </p>
        </div>
      </div>
      {method.href && (
        <span className="shrink-0 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-gray-300 transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
          <ArrowUpRight size={16} />
        </span>
      )}
    </>
  )

  const classes =
    'group flex items-center justify-between gap-4 px-6 py-5 bg-[#0a0a0a]/85 backdrop-blur-sm border border-white/10 transition-colors duration-200'

  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 + index * 0.08 }}
    >
      {method.href ? (
        <a
          href={method.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${classes} hover:border-white/40`}
        >
          {content}
        </a>
      ) : (
        <div className={classes}>{content}</div>
      )}
    </motion.li>
  )
}

export default function Contact() {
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
        <span className="flex items-center gap-2 text-gray-400">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for new projects
        </span>
      </div>

      <div className="relative z-10 grid gap-14 py-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-col gap-8"
        >
          <p className="text-xs font-mono tracking-widest text-gray-400">/Get in touch</p>

          <h1 className="text-6xl sm:text-7xl xl:text-[8rem] font-medium leading-[0.95] tracking-tight">
            Let&apos;s
            <br />
            <span className="text-primary">/</span>Work
            <br />
            Together.
          </h1>

          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-md">
            Have a project in mind? I&apos;d love to hear from you. I usually respond within 24 hours.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href={`https://mail.google.com/mail/?view=cm&to=${personalInfo.email}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-8 py-4 transition-colors duration-200"
            >
              Email Me
              <ArrowUpRight size={16} />
            </a>
            <a
              href="https://wa.me/254143276404"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-white hover:bg-gray-200 text-black text-sm font-semibold px-8 py-4 transition-colors duration-200"
            >
              WhatsApp
            </a>
          </div>
        </motion.div>

        <ul className="flex flex-col gap-3 w-full max-w-xl lg:justify-self-end">
          {contactMethods.map((method, i) => (
            <MethodRow key={method.label} method={method} index={i} />
          ))}
        </ul>
      </div>

      <div className="relative z-10 flex flex-col gap-1 md:flex-row md:items-end md:justify-between">
        <p className="text-sm font-semibold text-white">{personalInfo.title}</p>
        <p className="text-xs text-gray-400">
          {personalInfo.location} · {personalInfo.timezone}
        </p>
      </div>
    </section>
  )
}