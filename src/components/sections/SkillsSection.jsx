import React from 'react';
import { Code2, Layers, ShieldCheck, Server, Sparkles } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import RevealOnScroll from '../common/RevealOnScroll';
import SectionHeading from '../common/SectionHeading';
import SpotlightCard from '../common/SpotlightCard';

const ICON_MAP = {
  Code2,
  Layers,
  ShieldCheck,
  Server,
  Sparkles,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 py-20 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="Technical Arsenal"
            title="Skills & Engineering Capabilities"
            description="Modern React ecosystem, state management, automated testing, WCAG accessibility, and full-stack fundamentals."
          />
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((group, idx) => {
            const IconComponent = ICON_MAP[group.icon] || Code2;
            return (
              <RevealOnScroll key={group.title} delay={idx * 80}>
                <SpotlightCard className="p-6 h-full">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                      <IconComponent className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-bold text-white">{group.title}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-cyan-500/40 hover:text-cyan-200 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
