import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { FiChevronDown } from 'react-icons/fi';
import Reveal from '../components/Reveal';

const projects = [
  {
    num: '01',
    title: 'MedGuard AI',
    subtitle: 'AI Healthcare Risk Analysis',
    problem: 'Clinical risk assessment needs fast, structured insights — but manual workflows are slow and fragmented.',
    built: 'Built an AI-powered platform with async diagnostic workflows, real-time clinical assessment, and LLM-driven analysis.',
    impact: 'Faster risk evaluation flow with a modern web interface for actionable health insights.',
    tags: ['Python', 'FastAPI', 'Groq API', 'Next.js', 'TypeScript'],
    codeUrl: 'https://github.com/YogeshKumar-0/MedGuardAI',
    liveUrl: 'http://medguardlive.vercel.app/',
    color: 'from-emerald-400/15 to-cyan-400/5',
    accent: '#34d399',
    mock: { a: 'Risk Score', b: 'AI Diagnosis', c: 'Patient Flow' },
    metrics: [{ label: 'Diagnosis Speed', value: 92 }, { label: 'AI Confidence', value: 88 }, { label: 'Clinical Flow', value: 84 }],
    panel: 'Clinical Dashboard',
  },
  {
    num: '02',
    title: 'Styora',
    subtitle: 'Full-Stack E-Commerce Platform',
    problem: 'E-commerce requires secure auth, reliable data handling, and smooth user experience across the stack.',
    built: 'Developed a full-stack platform with Spring Boot APIs, JWT auth, PostgreSQL, React UI, and CI/CD deployment.',
    impact: 'End-to-end commerce flow with secure authentication and production-ready deployment pipeline.',
    tags: ['Java', 'Spring Boot', 'React.js', 'PostgreSQL', 'JWT'],
    codeUrl: 'https://github.com/YogeshKumar-0/Styora',
    liveUrl: 'http://styora.vercel.app/',
    color: 'from-sky-400/15 to-blue-400/5',
    accent: '#38bdf8',
    mock: { a: 'Product Grid', b: 'Secure Checkout', c: 'Auth + JWT' },
    metrics: [{ label: 'Checkout Flow', value: 90 }, { label: 'Auth Security', value: 95 }, { label: 'API Response', value: 87 }],
    panel: 'Storefront System',
  },
  {
    num: '03',
    title: 'Wildlife Monitor',
    subtitle: 'Distributed IoT Detection System',
    problem: 'Wildlife monitoring in remote areas needs real-time detection with low-power, field-ready hardware.',
    built: 'Created a distributed system using ESP32-CAM nodes, YOLOv5 inference, PIR sensors, and Flask backend.',
    impact: 'Real-time wildlife detection pipeline optimized for low-power edge deployment.',
    tags: ['Python', 'YOLOv5', 'ESP32', 'OpenCV', 'Flask'],
    codeUrl: 'https://github.com/YogeshKumar-0/Animal-Detection',
    liveUrl: '#',
    color: 'from-amber-400/15 to-orange-400/5',
    accent: '#fbbf24',
    mock: { a: 'Live Feed', b: 'YOLO Detect', c: 'Sensor Alerts' },
    metrics: [{ label: 'Detection Accuracy', value: 91 }, { label: 'Power Efficiency', value: 86 }, { label: 'Sensor Uptime', value: 93 }],
    panel: 'Edge Monitoring',
  },
];

function ProjectMockup({ p }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[rgb(var(--border)/0.45)] bg-[rgb(var(--bg)/0.55)]">
      <div className="flex items-center gap-2 border-b border-[rgb(var(--border)/0.35)] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
        <div className="ml-3 h-5 flex-1 rounded-md bg-[rgb(var(--surface)/0.7)] border border-[rgb(var(--border)/0.25)]" />
      </div>
      <div className={`relative p-4 sm:p-5 bg-gradient-to-br ${p.color}`}>
        <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full blur-2xl" style={{ background: `${p.accent}22` }} />
        <div className="grid gap-3 sm:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-3">
            <div className="rounded-xl border border-[rgb(var(--border)/0.35)] bg-[rgb(var(--surface)/0.55)] p-4">
              <div className="flex items-center justify-between">
                <div className="h-2.5 w-24 rounded bg-[rgb(var(--text-muted)/0.25)]" />
                <div className="h-5 w-14 rounded-full" style={{ background: `${p.accent}25` }} />
              </div>
              <div className="mt-4 font-display text-lg font-bold text-[rgb(var(--text))]">{p.title}</div>
              <div className="mt-3 space-y-2">
                <div className="h-2 w-full rounded bg-[rgb(var(--text-muted)/0.15)]" />
                <div className="h-2 w-4/5 rounded bg-[rgb(var(--text-muted)/0.12)]" />
                <div className="h-2 w-3/5 rounded bg-[rgb(var(--text-muted)/0.1)]" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[p.mock.a, p.mock.b, p.mock.c].map((label) => (
                <div key={label} className="rounded-lg border border-[rgb(var(--border)/0.3)] bg-[rgb(var(--surface)/0.45)] px-2 py-3 text-center">
                  <div className="mx-auto mb-2 h-1.5 w-8 rounded-full" style={{ background: p.accent }} />
                  <div className="text-[10px] font-medium text-[rgb(var(--text-muted))]">{label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-[rgb(var(--border)/0.35)] bg-[rgb(var(--surface)/0.45)] p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="text-[10px] uppercase tracking-[0.2em] text-accent">{p.panel}</div>
              <span className="h-2 w-2 rounded-full animate-pulse" style={{ background: p.accent }} />
            </div>
            {p.metrics.map((m) => (
              <div key={m.label} className="mb-3 last:mb-0">
                <div className="mb-1 flex justify-between text-[10px] text-[rgb(var(--text-muted))]"><span>{m.label}</span><span>{m.value}%</span></div>
                <div className="h-1.5 rounded-full bg-[rgb(var(--border)/0.35)]"><div className="h-full rounded-full transition-[width] duration-700 ease-out" style={{ width: `${m.value}%`, background: p.accent }} /></div>
              </div>
            ))}
            <div className="mt-4 rounded-lg border border-dashed border-[rgb(var(--border)/0.4)] p-3 text-center text-[11px] text-[rgb(var(--text-muted))]">{p.subtitle}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CaseStudy({ p, i }) {
  const [open, setOpen] = useState(false);
  const [rendered, setRendered] = useState(false);
  const toggle = () => setOpen((v) => { const n = !v; if (n) setRendered(true); return n; });
  return (
    <Reveal delay={i * 0.06}>
      <article className="group relative overflow-hidden rounded-[1.75rem] border border-[rgb(var(--border)/0.45)] bg-[rgb(var(--surface)/0.4)] backdrop-blur-md transition-[border-color] duration-300 hover:border-[rgb(var(--accent)/0.25)]">
        <div className={`absolute inset-0 bg-gradient-to-br ${p.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
        <div className="relative p-5 sm:p-7 lg:p-8">
          <div
            role="button"
            tabIndex={0}
            onClick={toggle}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } }}
            className="flex cursor-pointer flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
            aria-expanded={open}
          >
            <div className="flex gap-4 sm:gap-6">
              <div className="font-display text-4xl font-bold text-[rgb(var(--text-muted)/0.18)] sm:text-5xl">{p.num}</div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">{p.subtitle}</p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[rgb(var(--text))] sm:text-3xl lg:text-4xl">{p.title}</h3>
                <p className="mt-2 text-sm text-[rgb(var(--text-muted))] sm:hidden">{open ? 'Tap to collapse' : 'Tap to view case study'}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a href={p.codeUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[rgb(var(--border)/0.65)] text-[rgb(var(--text-muted))] transition hover:border-[rgb(var(--accent)/0.4)] hover:text-accent" aria-label="Code"><FaGithub size={17} /></a>
              {p.liveUrl !== '#' && <a href={p.liveUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[rgb(var(--accent)/0.12)] text-accent ring-1 ring-[rgb(var(--accent)/0.25)] transition hover:bg-[rgb(var(--accent)/0.18)]" aria-label="Live"><FaExternalLinkAlt size={14} /></a>}
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[rgb(var(--border)/0.55)] text-[rgb(var(--text-muted))] transition group-hover:text-accent" aria-hidden="true">
                <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}><FiChevronDown size={18} /></motion.span>
              </span>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {open && rendered && (
              <motion.div
                key="content"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="overflow-hidden"
              >
                <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1fr]">
                  <ProjectMockup p={p} />
                  <div className="grid gap-3 content-start">
                    <div className="rounded-2xl bg-[rgb(var(--bg)/0.25)] p-4 border border-[rgb(var(--border)/0.25)]">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">Problem</p>
                      <p className="text-sm leading-relaxed text-[rgb(var(--text-muted))]">{p.problem}</p>
                    </div>
                    <div className="rounded-2xl bg-[rgb(var(--bg)/0.25)] p-4 border border-[rgb(var(--border)/0.25)]">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">What I Built</p>
                      <p className="text-sm leading-relaxed text-[rgb(var(--text-muted))]">{p.built}</p>
                    </div>
                    <div className="rounded-2xl bg-[rgb(var(--bg)/0.25)] p-4 border border-[rgb(var(--border)/0.25)]">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">Impact</p>
                      <p className="text-sm leading-relaxed text-[rgb(var(--text-muted))]">{p.impact}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-5 flex flex-wrap gap-2">
            {p.tags.map((t) => <span key={t} className="rounded-lg border border-[rgb(var(--border)/0.5)] bg-[rgb(var(--bg)/0.35)] px-3 py-1.5 text-xs font-medium text-[rgb(var(--text-muted))]">{t}</span>)}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function ProjectsPage() {
  return (
    <div className="overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-6 sm:mb-10 lg:mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="section-kicker">Case Studies</span>
              <h2 className="section-title mt-3">Projects with <span className="text-[rgb(var(--text-muted)/0.6)]">purpose.</span></h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[rgb(var(--text-muted))] sm:text-base">Not just what I built — but why I built it, how it works, and what it solves.</p>
          </div>
        </Reveal>
        <div className="space-y-4 sm:space-y-5">
          {projects.map((p, i) => <CaseStudy key={p.title} p={p} i={i} />)}
        </div>
      </div>
    </div>
  );
}