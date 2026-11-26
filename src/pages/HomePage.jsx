import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiArrowDown, FiDownload, FiGithub, FiLinkedin, FiArrowUpRight, FiCode, FiZap } from 'react-icons/fi';
import Magnetic from '../components/Magnetic';

const ROLES = ['Full-Stack Developer', 'React Engineer', 'Backend Builder', 'IoT & AI Explorer'];
const STATS = [
  { value: 3, suffix: '+', label: 'Projects' },
  { value: 8.5, suffix: '', label: 'CGPA', decimal: true },
  { value: 2027, suffix: '', label: 'Grad Year' },
];

function Counter({ value, suffix = '', decimal = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = value;
    const duration = 1200;
    const step = 16;
    const inc = end / (duration / step);
    const t = setInterval(() => {
      start += inc;
      if (start >= end) { setN(end); clearInterval(t); }
      else setN(start);
    }, step);
    return () => clearInterval(t);
  }, [inView, value]);
  return <span ref={ref}>{decimal ? n.toFixed(1) : Math.floor(n)}{suffix}</span>;
}

export default function HomePage() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = ROLES[roleIndex];
    const t = setTimeout(() => {
      if (!deleting && text === full) setTimeout(() => setDeleting(true), 1600);
      else if (deleting && text === '') { setDeleting(false); setRoleIndex((p) => (p + 1) % ROLES.length); }
      else setText(full.substring(0, text.length + (deleting ? -1 : 1)));
    }, deleting ? 30 : 70);
    return () => clearTimeout(t);
  }, [text, deleting, roleIndex]);

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="relative min-h-[100svh] overflow-hidden px-4 pt-24 pb-10 sm:px-6 sm:pt-28 sm:pb-12 lg:px-8">
      <div className="pointer-events-none absolute left-1/2 top-20 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[rgb(var(--accent)/0.12)] blur-[120px]" />
      <div className="mx-auto max-w-7xl lg:min-h-[calc(100svh-10rem)] lg:flex lg:flex-col lg:justify-center">
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(132px,42%)] items-center gap-3 sm:gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="min-w-0">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[rgb(var(--border)/0.6)] bg-[rgb(var(--surface)/0.45)] px-2.5 py-1 text-[10px] font-medium text-[rgb(var(--text-muted))] backdrop-blur sm:px-4 sm:py-2 sm:text-xs">
              <span className="relative flex h-2 w-2 shrink-0 sm:h-2.5 sm:w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-accent sm:h-2.5 sm:w-2.5" /></span>
              <span className="truncate">Available for opportunities · Nexovian</span>
            </div>
            <p className="mt-4 font-mono text-[11px] text-accent sm:mt-7 sm:text-base">{"// full-stack developer & builder"}</p>
            <h1 className="mt-2 font-display text-[clamp(2.2rem,10.5vw,6.8rem)] font-bold leading-[0.9] tracking-[-0.045em] text-[rgb(var(--text))] sm:mt-3">
              YOGESH
              <span className="block text-[rgb(var(--text-muted)/0.72)]">KUMAR</span>
              <span className="block text-gradient">MALLIK.</span>
            </h1>
            <div className="mt-3 flex min-h-[1.75rem] items-center font-display text-[0.95rem] text-[rgb(var(--text-muted))] sm:mt-5 sm:min-h-[2.5rem] sm:text-2xl lg:text-3xl">
              <span className="mr-1.5 text-accent sm:mr-3">→</span>
              <span className="truncate">{text}</span>
              <span className="ml-1 inline-block h-[1em] w-[2px] shrink-0 animate-pulse bg-accent sm:w-[3px]" />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="relative w-full justify-self-end max-w-[160px] sm:max-w-[290px] lg:max-w-[430px]">
            <div className="absolute -inset-4 hidden rounded-full border border-[rgb(var(--accent)/0.15)] animate-[spin_20s_linear_infinite] sm:block" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-[rgb(var(--border)/0.5)] bg-[rgb(var(--surface)/0.45)] p-1 shadow-[0_12px_40px_rgb(var(--shadow)/0.18)] dark:shadow-[0_12px_40px_rgb(var(--shadow)/0.45)] sm:rounded-[2rem] sm:p-3">
              <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[rgb(var(--bg)/0.3)] via-transparent to-transparent" />
              <img src="/Profile-pic.jpg" alt="Yogesh Kumar Mallik" className="aspect-[3/4.2] w-full rounded-[1.35rem] object-cover object-[50%_16%] sm:aspect-[4/5] sm:rounded-[1.4rem]" loading="eager" />
            </div>
          </motion.div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.25fr_0.75fr] lg:items-stretch">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="min-w-0">
            <p className="max-w-2xl text-sm leading-relaxed text-[rgb(var(--text-muted))] sm:text-lg">
              I build digital products where <span className="text-[rgb(var(--text))] font-medium">clean engineering</span> meets <span className="text-[rgb(var(--text))] font-medium">bold interface</span>. From scalable backends to interactive frontends — I turn ideas into experiences people remember.
            </p>
            <div className="mt-5 flex flex-nowrap items-center gap-2 sm:gap-3">
              <Magnetic className="shrink-0">
                <button onClick={() => go('projects')} className="group inline-flex items-center gap-1.5 rounded-xl bg-accent px-3 py-2.5 text-xs font-semibold text-slate-950 transition hover:shadow-glow sm:gap-2 sm:rounded-2xl sm:px-6 sm:py-3.5 sm:text-sm">
                  <span className="sm:hidden">Projects</span><span className="hidden sm:inline">View case studies</span> <FiArrowDown className="transition group-hover:translate-y-0.5" size={16} />
                </button>
              </Magnetic>
              <a href="/Yogesh_Kumar_Mallik_Resume.pdf" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[rgb(var(--border)/0.7)] bg-[rgb(var(--surface)/0.35)] px-3 py-2.5 text-xs font-semibold text-[rgb(var(--text))] transition hover:border-[rgb(var(--accent)/0.4)] hover:text-accent sm:gap-2 sm:rounded-2xl sm:px-6 sm:py-3.5 sm:text-sm">
                <FiDownload size={15} /> Resume
              </a>
              <a href="https://github.com/YogeshKumar-0" target="_blank" rel="noreferrer" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[rgb(var(--border)/0.7)] bg-[rgb(var(--surface)/0.35)] text-[rgb(var(--text-muted))] transition hover:border-[rgb(var(--accent)/0.4)] hover:text-accent sm:h-[50px] sm:w-[50px] sm:rounded-2xl" aria-label="GitHub"><FiGithub size={18} /></a>
              <a href="https://www.linkedin.com/in/yogesh-kumar-mallik-1254281b2/" target="_blank" rel="noreferrer" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[rgb(var(--border)/0.7)] bg-[rgb(var(--surface)/0.35)] text-[rgb(var(--text-muted))] transition hover:border-[rgb(var(--accent)/0.4)] hover:text-accent sm:h-[50px] sm:w-[50px] sm:rounded-2xl" aria-label="LinkedIn"><FiLinkedin size={18} /></a>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3 max-w-lg">
              {STATS.map((s) => (
                <div key={s.label} className="rounded-2xl border border-[rgb(var(--border)/0.45)] bg-[rgb(var(--surface)/0.35)] px-3 py-3 backdrop-blur sm:px-4">
                  <div className="font-display text-xl font-bold text-[rgb(var(--text))] sm:text-2xl"><Counter value={s.value} suffix={s.suffix} decimal={s.decimal} /></div>
                  <div className="text-[10px] uppercase tracking-wider text-[rgb(var(--text-muted))] sm:text-[11px]">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }} className="bento-card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="section-kicker">Now Building</p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[rgb(var(--accent)/0.1)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-accent"><span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />Live</span>
            </div>
            <h3 className="mt-3 font-display text-lg font-bold text-[rgb(var(--text))] sm:text-xl">Software Developer Intern @ Nexovian</h3>
            <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--text-muted))]">Contributing to real-world engineering workflows, building clean features, and growing as a full-stack developer.</p>
            <div className="mt-4 space-y-2.5">
              <div className="flex items-center gap-2 text-sm text-[rgb(var(--text-muted))]"><FiCode className="text-accent" /> React · Spring Boot · PostgreSQL</div>
              <div className="flex items-center gap-2 text-sm text-[rgb(var(--text-muted))]"><FiZap className="text-accent" /> Focus: scalable, performance-driven products</div>
            </div>
            <a href="https://nexovian.in" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">nexovian.in <FiArrowUpRight size={14} /></a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}