import Reveal, { SectionTitle } from './Reveal'
import { profile } from '../data/resume'
import { Mail, Phone, Linkedin, Github, MapPin } from 'lucide-react'

const items = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: Linkedin, label: 'LinkedIn', value: 'rohitrathod12', href: profile.linkedin },
  { icon: Github, label: 'GitHub', value: 'rathodrohit12', href: profile.github },
]

export default function Contact() {
  return (
    <section id="contact" className="section-pad">
      <SectionTitle index="06" eyebrow="Get In Touch" title="Let's Work Together" />

      <Reveal>
        <div className="card relative overflow-hidden p-8 text-center sm:p-12">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-600/30 blur-[100px]" />

          <p className="mx-auto max-w-xl text-slate-300">
            I'm open to new opportunities, collaborations and interesting
            engineering challenges. Drop a message and I'll get back to you.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition-all hover:-translate-y-0.5 hover:bg-brand-500"
          >
            <Mail size={18} /> Say Hello
          </a>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {items.map((it) => (
              <a
                key={it.label}
                href={it.href}
                target={it.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="card-hover flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left transition-all"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-600/20 text-brand-300">
                  <it.icon size={18} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wide text-slate-500">{it.label}</div>
                  <div className="text-sm font-medium text-white">{it.value}</div>
                </div>
              </a>
            ))}
          </div>

          <p className="mt-8 flex items-center justify-center gap-1.5 text-sm text-slate-400">
            <MapPin size={15} className="text-brand-400" /> {profile.location}
          </p>
        </div>
      </Reveal>
    </section>
  )
}
