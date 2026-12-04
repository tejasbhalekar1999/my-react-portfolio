import React from 'react';
import { Award, GraduationCap, ExternalLink, UserCheck } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, PROFILE } from '../../data/portfolioData';
import RevealOnScroll from '../common/RevealOnScroll';
import SectionHeading from '../common/SectionHeading';
import SpotlightCard from '../common/SpotlightCard';

export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-20 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="About Me"
            title="Engineering Reliable & Inclusive Web Experiences"
            description="Combining strong frontend architecture with enterprise banking domain knowledge and accessibility-first design."
          />
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Summary & Certification */}
          <div className="lg:col-span-7 space-y-6">
            <RevealOnScroll delay={80}>
              <SpotlightCard className="p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                    <UserCheck className="h-5 w-5" />
                  </span>
                  <h3 className="text-xl font-bold text-white">Professional Summary</h3>
                </div>
                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  {PROFILE.summary}
                </p>
              </SpotlightCard>
            </RevealOnScroll>

            <RevealOnScroll delay={160}>
              <SpotlightCard className="p-6 sm:p-8" spotlightColor="rgba(139, 92, 246, 0.16)">
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400">
                    <Award className="h-5 w-5" />
                  </span>
                  <h3 className="text-xl font-bold text-white">Certifications</h3>
                </div>
                <div className="space-y-3">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.title}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4"
                    >
                      <div>
                        <p className="font-semibold text-white">{cert.title}</p>
                        <p className="text-xs text-slate-400 mt-0.5">Issued by {cert.issuer}</p>
                      </div>
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-300 hover:bg-cyan-500/20 transition self-start sm:self-auto"
                      >
                        Verify Credential
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </RevealOnScroll>
          </div>

          {/* Education */}
          <div className="lg:col-span-5">
            <RevealOnScroll delay={120}>
              <SpotlightCard className="p-6 sm:p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <h3 className="text-xl font-bold text-white">Education & Training</h3>
                </div>

                <div className="space-y-4">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-white text-sm">{edu.degree}</h4>
                        <span className="shrink-0 rounded-md bg-slate-800 px-2 py-0.5 text-xs font-medium text-cyan-300">
                          {edu.score}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{edu.institution}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{edu.year}</p>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
