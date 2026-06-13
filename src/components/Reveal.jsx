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

export function SectionTitle({ eyebrow, title }) {
  return (
    <Reveal className="mb-12 text-center">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-brand-400">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-extrabold text-white sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-brand-500 to-fuchsia-500" />
    </Reveal>
  )
}
