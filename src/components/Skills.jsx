import Reveal, { SectionTitle } from './Reveal'
import { skills } from '../data/resume'
import { Code, Server, Layout, Database, Wrench } from 'lucide-react'

const icons = {
  Languages: Code,
  Backend: Server,
  Frontend: Layout,
  Databases: Database,
  'DevOps & Tools': Wrench,
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <SectionTitle index="04" eyebrow="Toolbox" title="Technical Skills" />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => {
          const Icon = icons[group.category] || Code
          return (
            <Reveal key={group.category} delay={i * 0.08}>
              <div className="card card-hover h-full p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600/20 text-brand-300">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-bold text-white">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-300 transition-colors hover:border-brand-400/60 hover:text-brand-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
