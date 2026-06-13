import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, ArrowDown } from 'lucide-react'
import { profile } from '../data/resume'

const ROLES = [
  'Java Fullstack Developer',
  'Spring Boot Engineer',
  'Microservices Architect',
  'AI/ML Integrator',
]

function useTypewriter(words, typing = 90, pause = 1400) {
  const [text, setText] = useState('')
  const [i, setI] = useState(0)
  const [del, setDel] = useState(false)

  useEffect(() => {
    const current = words[i % words.length]
    let t
    if (!del && text === current) {
      t = setTimeout(() => setDel(true), pause)
    } else if (del && text === '') {
      setDel(false)
      setI((n) => n + 1)
    } else {
      t = setTimeout(
        () => {
          setText((prev) =>
            del ? prev.slice(0, -1) : current.slice(0, prev.length + 1),
          )
        },
        del ? typing / 2 : typing,
      )
    }
    return () => clearTimeout(t)
  }, [text, del, i, words, typing, pause])

  return text
}

export default function Hero() {
  const typed = useTypewriter(ROLES)

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-brand-700/30 blur-[120px] animate-glow" />
        <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-fuchsia-700/20 blur-[120px] animate-glow" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-brand-500/10 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-28 pb-16 sm:px-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="chip mb-6"
          >
            <span className="mr-2 h-2 w-2 rounded-full bg-green-400" />
            Available for opportunities
          </motion.span>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mb-2 font-mono text-sm text-brand-300"
          >
            {'> '}Hi there, my name is
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-7xl"
          >
            {profile.name}
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-3 flex min-h-[2.2rem] items-center font-display text-xl font-semibold text-slate-400 sm:text-3xl"
          >
            <span className="gradient-text">{typed}</span>
            <span className="ml-1 inline-block h-7 w-[3px] animate-blink bg-brand-400 sm:h-8" />
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 flex items-center gap-2 text-sm text-slate-400"
          >
            <MapPin size={16} className="text-brand-400" />
            {profile.location}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition-all hover:-translate-y-0.5 hover:bg-brand-500"
            >
              View My Work
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-200"
            >
              <Mail size={16} /> Get in Touch
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-slate-500"
          >
            <span>
              <span className="text-brand-400">const</span> exp ={' '}
              <span className="text-fuchsia-300">"2+ yrs"</span>
            </span>
            <span>
              <span className="text-brand-400">const</span> apis ={' '}
              <span className="text-fuchsia-300">"30+"</span>
            </span>
            <span>
              <span className="text-brand-400">const</span> stack ={' '}
              <span className="text-fuchsia-300">"Spring · React"</span>
            </span>
          </motion.div>
        </div>

        {/* IDE / code window */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden md:block"
        >
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-brand-600/30 to-fuchsia-500/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#140d22]/90 shadow-2xl shadow-brand-950/50 backdrop-blur">
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
              <span className="h-3 w-3 rounded-full bg-green-400/80" />
              <span className="ml-3 font-mono text-xs text-slate-500">
                Developer.java
              </span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
              <code>
                <span className="text-fuchsia-300">public class</span>{' '}
                <span className="text-yellow-200">Developer</span>{' '}
                {'{'}
                {'\n'}
                {'  '}
                <span className="text-fuchsia-300">private</span>{' '}
                <span className="text-brand-300">String</span> name ={' '}
                <span className="text-green-300">"Rohit Rathod"</span>;{'\n'}
                {'  '}
                <span className="text-fuchsia-300">private</span>{' '}
                <span className="text-brand-300">String[]</span> stack = {'{'}
                {'\n'}
                {'    '}
                <span className="text-green-300">"Spring Boot"</span>,{' '}
                <span className="text-green-300">"React"</span>,{'\n'}
                {'    '}
                <span className="text-green-300">"Microservices"</span>,{' '}
                <span className="text-green-300">"Kafka"</span>,{'\n'}
                {'    '}
                <span className="text-green-300">"Docker"</span>,{' '}
                <span className="text-green-300">"AI/ML"</span>
                {'\n'}
                {'  '}
                {'};'}
                {'\n\n'}
                {'  '}
                <span className="text-fuchsia-300">public</span>{' '}
                <span className="text-brand-300">boolean</span>{' '}
                <span className="text-yellow-200">isAvailable</span>() {'{'}
                {'\n'}
                {'    '}
                <span className="text-fuchsia-300">return</span>{' '}
                <span className="text-brand-300">true</span>;
                <span className="ml-1 inline-block h-4 w-2 animate-blink bg-brand-400 align-middle" />
                {'\n'}
                {'  '}
                {'}'}
                {'\n'}
                {'}'}
              </code>
            </pre>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 transition-colors hover:text-brand-300"
        aria-label="Scroll down"
      >
        <ArrowDown className="animate-bounce" size={22} />
      </a>
    </section>
  )
}
