const TECH = [
  'Java',
  'Spring Boot',
  'Microservices',
  'React',
  'Kafka',
  'Docker',
  'PostgreSQL',
  'MongoDB',
  'REST APIs',
  'Redis',
  'JWT / OAuth2',
  'AI / LLM APIs',
]

export default function Marquee() {
  const items = [...TECH, ...TECH]
  return (
    <div className="relative border-y border-white/10 bg-white/[0.02] py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {items.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-mono text-sm font-medium uppercase tracking-wider text-slate-400"
          >
            {t}
            <span className="text-brand-500">/</span>
          </span>
        ))}
      </div>
    </div>
  )
}
