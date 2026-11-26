import React from 'react';
import { motion } from 'framer-motion';

const sections = [
  { id: 'home', label: 'Start' },
  { id: 'journey', label: 'Journey' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'projects', label: 'Projects' },
  { id: 'proof', label: 'Proof' },
  { id: 'contact', label: 'Contact' },
];

export default function SectionDots({ activeSection }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 88, behavior: 'smooth' });
  };
  return (
    <div className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 xl:flex">
      {sections.map((s) => {
        const active = activeSection === s.id;
        return (
          <button key={s.id} onClick={() => scrollTo(s.id)} className="group relative flex items-center justify-end" aria-label={s.label}>
            <span className="pointer-events-none absolute right-6 whitespace-nowrap rounded-md bg-[rgb(var(--surface)/0.9)] px-2 py-1 text-[11px] text-[rgb(var(--text-muted))] opacity-0 shadow transition group-hover:opacity-100 border border-[rgb(var(--border)/0.5)]">{s.label}</span>
            <span className={`h-2.5 w-2.5 rounded-full border transition ${active ? 'border-accent bg-accent shadow-[0_0_10px_rgb(var(--accent)/0.8)]' : 'border-[rgb(var(--border))] bg-transparent hover:border-accent/60'}`} />
          </button>
        );
      })}
    </div>
  );
}