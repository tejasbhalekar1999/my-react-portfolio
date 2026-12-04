import React from 'react';

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-12 max-w-2xl">
      <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium tracking-wider text-cyan-300 uppercase mb-4">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
        {eyebrow}
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base text-slate-400 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
