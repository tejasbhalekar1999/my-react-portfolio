import React from 'react';
import { ArrowRight, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { useTypewriter } from '../../hooks/useTypewriter';
import SpotlightCard from '../common/SpotlightCard';

export default function HeroSection() {
  const typedRole = useTypewriter(PROFILE.roles);

  return (
    <section id="top" className="relative z-10 pt-16 pb-20 sm:pt-24 sm:pb-28">
      {/* Ambient gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 h-80 w-[42rem] rounded-full bg-gradient-to-r from-cyan-500/15 via-blue-500/15 to-violet-600/15 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300 mb-6">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <span>{PROFILE.availability}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              Hi, I’m{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                {PROFILE.name}
              </span>
            </h1>

            <div className="mt-4 h-9 flex items-center text-lg sm:text-2xl font-semibold text-slate-300">
              <span>{typedRole}</span>
              <span className="ml-1 inline-block h-6 w-0.5 bg-cyan-400 animate-pulse" />
            </div>

            <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-400 leading-relaxed">
              Building scalable, accessible, and high-converting web applications in{' '}
              <span className="text-slate-200 font-medium">React.js</span>,{' '}
              <span className="text-slate-200 font-medium">Next.js</span>, and{' '}
              <span className="text-slate-200 font-medium">TypeScript</span> across enterprise banking and financial platforms.
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
              <MapPin className="h-4 w-4 text-cyan-400" />
              <span>{PROFILE.location}</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 hover:brightness-110 transition"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-white hover:border-cyan-400/50 hover:bg-slate-800/80 transition"
              >
                Get in Touch
              </a>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="rounded-xl border border-slate-800 bg-slate-900/80 p-2.5 text-slate-400 hover:border-cyan-500/40 hover:text-cyan-300 transition"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="rounded-xl border border-slate-800 bg-slate-900/80 p-2.5 text-slate-400 hover:border-cyan-500/40 hover:text-cyan-300 transition"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send Email"
                className="rounded-xl border border-slate-800 bg-slate-900/80 p-2.5 text-slate-400 hover:border-cyan-500/40 hover:text-cyan-300 transition"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Code/Metrics Card */}
          <div className="lg:col-span-5">
            <SpotlightCard className="p-6 sm:p-7 animate-float-slow">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400">
                  <Sparkles className="h-3.5 w-3.5" />
                  developer.config.ts
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {PROFILE.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-800/90 bg-slate-950/70 p-4"
                  >
                    <p className="text-xs text-slate-400">{item.label}</p>
                    <p className="mt-1 text-lg font-bold text-white">{item.value}</p>
                    <p className="mt-0.5 text-xs text-cyan-400">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-slate-800/80 bg-slate-950/90 p-4 font-mono text-xs text-slate-300 leading-relaxed">
                <p>
                  <span className="text-violet-400">const</span>{' '}
                  <span className="text-cyan-300">stack</span> = [
                  <span className="text-emerald-300">'React 19'</span>,{' '}
                  <span className="text-emerald-300">'Next.js'</span>,{' '}
                  <span className="text-emerald-300">'TypeScript'</span>];
                </p>
                <p className="mt-1">
                  <span className="text-violet-400">export const</span>{' '}
                  <span className="text-cyan-300">focus</span> ={' '}
                  <span className="text-amber-300">'FinTech & WCAG A11y'</span>;
                </p>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
