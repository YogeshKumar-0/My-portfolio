import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiBriefcase, FiBookOpen, FiCode, FiTarget, FiExternalLink } from 'react-icons/fi';
import Reveal from '../components/Reveal';

const milestones = [
  { year: '2011 — 2021', title: 'The Foundation', subtitle: 'D.A.V. Public School, Bariatu, Ranchi', desc: 'Built my academic foundation and curiosity for how things work. Completed secondary schooling with 90%.', icon: <FiBookOpen />, tag: 'Class X · 90%', impact: 'Curiosity became habit.' },
  { year: '2021 — 2023', title: 'Choosing the Path', subtitle: 'D.A.V. Public School, Bariatu, Ranchi', desc: 'Higher secondary years shaped my interest in technology and problem-solving, leading me toward Computer Science.', icon: <FiBookOpen />, tag: 'Class XII · 77%', impact: 'Direction got clear.' },
  { year: '2023 — 2027', title: 'Engineering the Future', subtitle: 'Pimpri Chinchwad University, Pune', desc: 'Diving deep into CSE — full-stack development, backend systems, cloud, and real-world product building.', icon: <FiCode />, tag: 'B.Tech CSE · 8.5 CGPA', impact: 'Learning by building.' },
  { year: 'Present', title: 'Building in the Real World', subtitle: 'Nexovian — Software Developer Intern', desc: 'Contributing to real engineering workflows, shipping features with clean code, usability, and performance in mind.', icon: <FiBriefcase />, tag: 'SDE Intern', current: true, link: 'https://nexovian.in', impact: 'Real impact, real users.' },
  { year: 'Next', title: 'The Target Ahead', subtitle: 'High-impact Engineering Teams', desc: 'Aiming to build scalable, performance-driven products — growing deeper in React, Spring Boot, cloud, and distributed systems.', icon: <FiTarget />, tag: 'Growth Mode', impact: 'Bigger problems, bigger growth.' },
];

export default function JourneyPage() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%']);

  return (
    <div ref={ref} className="relative overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:gap-14">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div>
              <span className="section-kicker">The Journey</span>
              <h2 className="section-title mt-3">Not just a resume.<br /><span className="text-[rgb(var(--text-muted)/0.62)]">A story in motion.</span></h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[rgb(var(--text-muted))] sm:text-base">
                From curiosity to code, from classrooms to Nexovian — every chapter shaped how I build today.
              </p>
              <div className="mt-8 hidden space-y-3 lg:block">
                {milestones.map((m, i) => (
                  <div key={m.title} className="flex items-center gap-3 text-sm">
                    <span className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${m.current ? 'bg-accent text-slate-950' : 'bg-[rgb(var(--accent)/0.1)] text-accent'}`}>{i + 1}</span>
                    <span className={m.current ? 'text-[rgb(var(--text))] font-medium' : 'text-[rgb(var(--text-muted))]'}>{m.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="relative pl-8 sm:pl-10 lg:pl-12">
            <div className="absolute left-3 top-2 bottom-2 w-px bg-[rgb(var(--border)/0.4)] sm:left-4" />
            <motion.div style={{ height: lineHeight }} className="absolute left-3 top-2 w-px bg-gradient-to-b from-accent via-accent/70 to-transparent sm:left-4" />
            <div className="space-y-5 sm:space-y-6">
              {milestones.map((m, i) => (
                <Reveal key={m.title} delay={i * 0.04}>
                  <motion.article whileHover={{ x: 4 }} className={`relative bento-card p-5 sm:p-6 ${m.current ? 'ring-1 ring-[rgb(var(--accent)/0.3)] shadow-glow' : ''}`}>
                    <div className="absolute -left-[2.45rem] top-6 flex h-9 w-9 items-center justify-center rounded-xl border border-[rgb(var(--accent)/0.35)] bg-[rgb(var(--bg))] text-accent shadow-[0_0_0_6px_rgb(var(--bg))] sm:-left-[2.95rem] lg:-left-[3.45rem]">
                      {m.icon}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="rounded-full bg-[rgb(var(--accent)/0.1)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent ring-1 ring-[rgb(var(--accent)/0.2)]">{m.year}</span>
                      {m.current && <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-950">Now</span>}
                    </div>
                    <h3 className="font-display text-xl font-bold text-[rgb(var(--text))] sm:text-2xl">{m.title}</h3>
                    <div className="mt-1 text-sm font-medium text-[rgb(var(--text-muted))]">
                      {m.link ? <a href={m.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-accent transition">{m.subtitle} <FiExternalLink size={13} /></a> : m.subtitle}
                    </div>
                    <p className="mt-3 text-[15px] leading-relaxed text-[rgb(var(--text-muted))]">{m.desc}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className="rounded-lg border border-[rgb(var(--border)/0.5)] bg-[rgb(var(--bg-muted)/0.45)] px-3 py-1.5 text-xs font-medium text-[rgb(var(--text-muted))]">{m.tag}</span>
                      <span className="text-xs text-accent/80 italic">{m.impact}</span>
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}