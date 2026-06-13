import Reveal, { SectionTitle } from './Reveal'
import { projects } from '../data/resume'
import { Github, FolderGit2, ArrowUpRight } from 'lucide-react'

export default function Projects() {
  return (
    <section id="projects" className="section-pad">
      <SectionTitle index="03" eyebrow="My Work" title="Featured Projects" />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.1}>
            <article className="card card-hover group flex h-full flex-col p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600/20 text-brand-300 transition-transform group-hover:scale-110">
                  <FolderGit2 size={22} />
                </div>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-sm font-medium text-slate-400 transition-colors hover:text-brand-300"
                >
                  <Github size={18} />
                </a>
              </div>

              <h3 className="mt-5 flex items-center gap-1 text-xl font-bold text-white">
                {p.name}
                <ArrowUpRight
                  size={18}
                  className="text-brand-400 opacity-0 transition-opacity group-hover:opacity-100"
                />
              </h3>

              <ul className="mt-3 flex-1 space-y-2">
                {p.points.map((pt, idx) => (
                  <li key={idx} className="flex gap-2 text-sm leading-relaxed text-slate-300">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-300 transition-colors hover:text-brand-200"
              >
                <Github size={16} /> View Source
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
