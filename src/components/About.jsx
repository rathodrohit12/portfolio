import Reveal, { SectionTitle } from './Reveal'
import { profile, stats } from '../data/resume'
import { Code2, Layers, Cpu, GitBranch } from 'lucide-react'

const highlights = [
  { icon: Code2, title: 'Fullstack Engineering', desc: 'Spring Boot + React end-to-end delivery.' },
  { icon: Layers, title: 'Microservices', desc: 'Scalable, cloud-native distributed systems.' },
  { icon: Cpu, title: 'AI/ML Integration', desc: 'OpenCV, LangChain & OpenAI API in production.' },
  { icon: GitBranch, title: 'Clean Architecture', desc: 'SOLID principles & solid system design.' },
]

export default function About() {
  return (
    <section id="about" className="section-pad">
      <SectionTitle index="01" eyebrow="Who I Am" title="About Me" />

      <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <p className="text-lg leading-relaxed text-slate-300">
            {profile.summary}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="card card-hover p-5 text-center">
                <div className="gradient-text text-3xl font-extrabold">{s.value}</div>
                <div className="mt-1 text-xs font-medium text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1">
          {highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.08}>
              <div className="card card-hover flex items-start gap-4 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600/20 text-brand-300">
                  <h.icon size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{h.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{h.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
