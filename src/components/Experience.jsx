import Reveal, { SectionTitle } from './Reveal'
import { experience } from '../data/resume'
import { Briefcase, MapPin, CheckCircle2 } from 'lucide-react'

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <SectionTitle index="02" eyebrow="Career" title="Where I've Worked" />

      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-brand-500 via-brand-700/50 to-transparent sm:left-5" />

        <div className="space-y-10">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.1}>
              <div className="relative pl-12 sm:pl-16">
                <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-brand-500/40 bg-brand-600/20 text-brand-300 sm:h-10 sm:w-10">
                  <Briefcase size={16} />
                </span>

                <div className="card card-hover p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-white">{job.role}</h3>
                      <p className="font-semibold text-brand-300">{job.company}</p>
                    </div>
                    <span className="chip">{job.period}</span>
                  </div>

                  <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-400">
                    <MapPin size={14} className="text-brand-400" /> {job.location}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {job.points.map((p, idx) => (
                      <li key={idx} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand-400" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
