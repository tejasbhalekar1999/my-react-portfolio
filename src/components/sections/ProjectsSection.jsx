import React, { useState } from 'react';
import { ArrowUpRight, Building2, Sparkles, ExternalLink } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../../data/portfolioData';
import RevealOnScroll from '../common/RevealOnScroll';
import SectionHeading from '../common/SectionHeading';
import SpotlightCard from '../common/SpotlightCard';

export default function ProjectsSection({ onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="relative z-10 py-20 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="Featured Work"
            title="Enterprise FinTech & Web Projects"
            description="Production banking platforms, interactive financial calculators, and CMS-driven web applications built for scale and accessibility."
          />
        </RevealOnScroll>

        {/* Category Filter Tabs */}
        <div role="tablist" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  active
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-semibold shadow-lg shadow-cyan-500/20'
                    : 'border border-slate-800 bg-slate-900/70 text-slate-400 hover:text-white hover:border-slate-700'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => (
            <RevealOnScroll key={project.id} delay={idx * 90}>
              <SpotlightCard
                onClick={() => onSelectProject(project)}
                className="group cursor-pointer p-6 sm:p-7 h-full flex flex-col justify-between"
              >
                <div>
                  <div className={`h-1.5 w-16 rounded-full bg-gradient-to-r ${project.accent} mb-5`} />

                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400">
                      <Building2 className="h-3.5 w-3.5" />
                      {project.client}
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                        <Sparkles className="h-3 w-3" />
                        Enterprise Flagship
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-slate-800 bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 5 && (
                      <span className="rounded-md bg-slate-800/70 px-2 py-1 text-[11px] text-slate-400">
                        +{project.tech.length - 5}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 group-hover:text-cyan-300"
                  >
                    Inspect Architecture & Contributions
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                  {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20 transition"
                  >
                    Open Live Site
                    <ExternalLink className="h-4 w-4" />
                  </a>
          )}
                </div>
              </SpotlightCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
