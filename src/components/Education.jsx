import Reveal, { SectionTitle } from './Reveal'
import { education, certifications } from '../data/resume'
import { GraduationCap, Award } from 'lucide-react'

export default function Education() {
  return (
    <section id="education" className="section-pad">
      <SectionTitle index="05" eyebrow="Background" title="Education & Achievements" />

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-white">
            <GraduationCap className="text-brand-400" size={22} /> Education
          </h3>
          <div className="space-y-4">
            {education.map((e, i) => (
              <Reveal key={e.school} delay={i * 0.08}>
                <div className="card card-hover p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="font-semibold text-white">{e.school}</h4>
                    <span className="chip">{e.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-brand-200">{e.degree}</p>
                  <p className="mt-1 text-sm text-slate-400">
                    {e.detail} · {e.location}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-white">
            <Award className="text-brand-400" size={22} /> Certifications
          </h3>
          <div className="space-y-4">
            {certifications.map((c, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="card card-hover flex gap-3 p-5">
                  <Award size={18} className="mt-0.5 shrink-0 text-brand-400" />
                  <p className="text-sm leading-relaxed text-slate-300">{c}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
