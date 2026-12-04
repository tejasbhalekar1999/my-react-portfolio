import React from 'react';
import { PROFILE } from '../../data/portfolioData';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-slate-800/70 bg-[#05050A] py-8">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 text-sm text-slate-500">
        <p>
          © {new Date().getFullYear()} <span className="text-slate-300">{PROFILE.name}</span>. Built with React, Tailwind CSS & Vite.
        </p>
        <p className="text-xs text-slate-500">
          Crafted with semantic HTML & WCAG accessibility best practices.
        </p>
      </div>
    </footer>
  );
}
