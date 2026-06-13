import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/resume'

const socials = [
  { icon: Github, href: profile.github, label: 'GitHub' },
  { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
]

export default function SideRail() {
  return (
    <>
      {/* Left: social icons */}
      <div className="fixed bottom-0 left-6 z-40 hidden flex-col items-center gap-5 lg:flex">
        {socials.map(({ icon: Icon, href, label }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            aria-label={label}
            className="text-slate-500 transition-all hover:-translate-y-1 hover:text-brand-300"
          >
            <Icon size={19} />
          </a>
        ))}
        <span className="mt-2 h-24 w-px bg-gradient-to-b from-brand-500/50 to-transparent" />
      </div>

      {/* Right: vertical email */}
      <div className="fixed bottom-0 right-7 z-40 hidden flex-col items-center gap-6 lg:flex">
        <a
          href={`mailto:${profile.email}`}
          className="font-mono text-xs tracking-widest text-slate-500 transition-colors hover:text-brand-300 [writing-mode:vertical-rl]"
        >
          {profile.email}
        </a>
        <span className="h-24 w-px bg-gradient-to-b from-brand-500/50 to-transparent" />
      </div>
    </>
  )
}
