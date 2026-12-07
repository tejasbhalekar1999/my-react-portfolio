import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import RevealOnScroll from '../common/RevealOnScroll';
import SectionHeading from '../common/SectionHeading';
import SpotlightCard from '../common/SpotlightCard';

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState('');
  const [copyError, setCopyError] = useState('');

  const handleCopy = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setCopyError('');
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      setCopiedField('');
      setCopyError(`Unable to copy ${label}. Please copy it manually.`);
    }
  };

  return (
    <section id="contact" className="relative z-10 py-20 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="Get In Touch"
            title="Let’s Build Something Impactful"
            description="Reach out for frontend engineering roles, React/Next.js consulting, or enterprise UI development."
          />
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email Card */}
          <RevealOnScroll delay={60}>
            <SpotlightCard className="p-6 h-full flex flex-col justify-between">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-4">
                  <Mail className="h-5 w-5" />
                </span>
                <h3 className="text-base font-bold text-white">Email</h3>
                <p className="mt-1 text-sm text-slate-300 break-all">{PROFILE.email}</p>
              </div>
              <div className="mt-5 flex items-center gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="rounded-lg bg-cyan-500/15 border border-cyan-500/30 px-3 py-1.5 text-xs font-medium text-cyan-300 hover:bg-cyan-500/25 transition"
                >
                  Send Email
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white transition"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </SpotlightCard>
          </RevealOnScroll>

          {/* Phone Card */}
          <RevealOnScroll delay={120}>
            <SpotlightCard className="p-6 h-full flex flex-col justify-between">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 mb-4">
                  <Phone className="h-5 w-5" />
                </span>
                <h3 className="text-base font-bold text-white">Phone</h3>
                <p className="mt-1 text-sm text-slate-300">{PROFILE.phone}</p>
              </div>
              <div className="mt-5 flex items-center gap-2">
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="rounded-lg bg-violet-500/15 border border-violet-500/30 px-3 py-1.5 text-xs font-medium text-violet-300 hover:bg-violet-500/25 transition"
                >
                  Call Now
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white transition"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </SpotlightCard>
          </RevealOnScroll>

          {/* Location & Social Card */}
          <RevealOnScroll delay={180}>
            <SpotlightCard className="p-6 h-full flex flex-col justify-between">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-4">
                  <MapPin className="h-5 w-5" />
                </span>
                <h3 className="text-base font-bold text-white">Location & Profiles</h3>
                <p className="mt-1 text-sm text-slate-300">{PROFILE.location}</p>
              </div>
              <div className="mt-5 flex items-center gap-2">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-500/40 hover:text-cyan-300 transition"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-500/40 hover:text-cyan-300 transition"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
              </div>
            </SpotlightCard>
          </RevealOnScroll>
        </div>
        <p role="status" aria-live="polite" className="mt-4 text-sm text-rose-300">
          {copyError}
        </p>
      </div>
    </section>
  );
}
