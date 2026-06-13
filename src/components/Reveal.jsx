import { motion } from 'framer-motion'

export default function Reveal({ children, delay = 0, y = 24, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionTitle({ eyebrow, title, index = '01' }) {
  return (
    <Reveal className="mb-12">
      <div className="flex items-end gap-4">
        <span className="font-mono text-5xl font-bold text-brand-500/25 sm:text-6xl">
          {index}
        </span>
        <div className="pb-1">
          <p className="mono-label mb-1">{eyebrow}</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <div className="h-px w-16 bg-brand-500" />
        <div className="h-px flex-1 bg-white/10" />
      </div>
    </Reveal>
  )
}
