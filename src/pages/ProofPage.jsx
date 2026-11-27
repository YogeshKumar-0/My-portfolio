import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { FiAward } from 'react-icons/fi';
import Reveal from '../components/Reveal';

const marquee = ['React', 'Next.js', 'Spring Boot', 'FastAPI', 'AWS', 'Docker', 'PostgreSQL', 'TypeScript', 'Tailwind', 'Jenkins', 'MongoDB', 'Redis'];
const loop = [...marquee, ...marquee];

const skillGroups = [
  { title: 'Languages & Core', items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL'] },
  { title: 'Backend & Data', items: ['Spring Boot', 'FastAPI', 'Flask', 'PostgreSQL', 'MongoDB', 'Redis'] },
  { title: 'Frontend & UI', items: ['React.js', 'Next.js', 'Tailwind CSS', 'Framer Motion'] },
  { title: 'Cloud & DevOps', items: ['AWS', 'Docker', 'Jenkins', 'CI/CD', 'Git & GitHub'] },
];

const certs = [
  { name: 'IBM Machine Learning Professional Certificate (2026)', issuer: 'IBM', url: 'https://coursera.org/' },
  { name: 'Software Engineering Specialization, HKUST (2025)', issuer: 'HKUST', url: 'https://coursera.org/verify/specialization/SL67DW63RDI8' },
  { name: 'AWS Academy Data Engineering Virtual Internship (2024)', issuer: 'AWS Academy / AICTE', url: 'https://coursera.org/' },
  { name: 'Oracle Cloud Infrastructure AI Foundations Associate', issuer: 'Oracle', url: 'https://coursera.org/' },
];

export default function ProofPage() {
  return (
    <div className="overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-6 sm:mb-8 lg:mb-10 max-w-3xl">
            <span className="section-kicker">Proof</span>
            <h2 className="section-title mt-3">Skills, tools <span className="text-[rgb(var(--text-muted)/0.6)]">& credentials.</span></h2>
            <p className="mt-5 text-base leading-relaxed text-[rgb(var(--text-muted))]">The stack I use, the skills I sharpen, and the credentials I've earned along the way.</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="relative -mx-4 mb-6 overflow-hidden border-y border-[rgb(var(--border)/0.4)] bg-[rgb(var(--bg-muted)/0.3)] py-4 sm:-mx-6 sm:mb-10 sm:py-5 lg:-mx-8">
            <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-[rgb(var(--bg))] to-transparent sm:w-24" />
            <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-[rgb(var(--bg))] to-transparent sm:w-24" />
            <div className="animate-marquee gap-8 px-6 sm:gap-12">
              {loop.map((s, i) => <span key={`${s}-${i}`} className="font-display text-xl font-bold text-[rgb(var(--text-muted)/0.45)] transition hover:text-accent sm:text-2xl">{s}</span>)}
            </div>
          </div>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {skillGroups.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.05}>
                <div className="bento-card h-full p-4 sm:p-6">
                  <h3 className="font-display text-sm font-semibold text-[rgb(var(--text))] sm:text-base"><span className="text-accent">// </span>{g.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                    {g.items.map((item) => (
                      <span key={item} className="rounded-lg border border-[rgb(var(--border)/0.5)] bg-[rgb(var(--bg)/0.35)] px-2 py-1 text-[11px] font-medium text-[rgb(var(--text-muted))] transition hover:border-[rgb(var(--accent)/0.35)] hover:text-accent sm:px-3 sm:py-1.5 sm:text-xs">{item}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="bento-card h-full p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-4 sm:mb-5">
                <FiAward className="text-accent" size={20} />
                <h3 className="font-display text-lg font-semibold text-[rgb(var(--text))]">Certifications</h3>
              </div>
              <div className="space-y-2.5 sm:space-y-3">
                {certs.map((c) => (
                  <a key={c.name} href={c.url} target="_blank" rel="noreferrer" className="group flex items-start gap-3 rounded-xl border border-[rgb(var(--border)/0.35)] bg-[rgb(var(--bg)/0.25)] p-3 sm:p-4 transition hover:border-[rgb(var(--accent)/0.3)] hover:bg-[rgb(var(--accent)/0.04)]">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent/70" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-[rgb(var(--text))] group-hover:text-accent transition">{c.name}</p>
                      <p className="mt-1 text-[11px] uppercase tracking-wider text-[rgb(var(--text-muted))]">{c.issuer}</p>
                    </div>
                    <FaExternalLinkAlt size={12} className="mt-1 shrink-0 text-[rgb(var(--text-muted))] group-hover:text-accent" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}