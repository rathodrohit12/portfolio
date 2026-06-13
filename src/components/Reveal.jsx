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

export function SectionTitle({ index, eyebrow, title }) {
  return (
    <Reveal className="mb-12">
      <div className="flex items-center gap-3">
        {index && <span className="section-index">{index}</span>}
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-400">
          {eyebrow}
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-brand-500/40 to-transparent" />
      </div>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
        {title}
      </h2>
    </Reveal>
  )
}
