import React from 'react';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE } from '../../data/portfolioData';
import RevealOnScroll from '../common/RevealOnScroll';
import SectionHeading from '../common/SectionHeading';
import SpotlightCard from '../common/SpotlightCard';

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 py-20 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="Career Journey"
            title="Professional Experience"
            description="4+ years delivering mission-critical frontend applications, reusable component systems, and accessible user journeys."
          />
        </RevealOnScroll>

        <div className="relative space-y-8 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-cyan-500 before:via-slate-700 before:to-transparent hidden sm:block" />

        <div className="space-y-8">
          {EXPERIENCE.map((exp, idx) => (
            <RevealOnScroll key={exp.id} delay={idx * 120}>
              <SpotlightCard className="p-6 sm:p-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 text-cyan-400">
                      <Briefcase className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                        {exp.current && (
                          <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-base font-medium text-cyan-400 mt-1">{exp.company}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-400 bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2 self-start md:self-auto">
                    <Calendar className="h-4 w-4 text-cyan-400" />
                    <span>
                      {exp.period} · <strong className="text-slate-200">{exp.duration}</strong>
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-3">
                  {exp.achievements.map((point, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-slate-300">
                      <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-1" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-1 text-xs font-medium text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
