import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { FiArrowUpRight, FiMail, FiDownload } from 'react-icons/fi';
import Reveal from '../components/Reveal';
import Magnetic from '../components/Magnetic';

const socials = [
  { label: 'GitHub', handle: '@YogeshKumar-0', href: 'https://github.com/YogeshKumar-0', icon: <FaGithub size={20} /> },
  { label: 'LinkedIn', handle: 'Yogesh Kumar Mallik', href: 'https://www.linkedin.com/in/yogesh-kumar-mallik-1254281b2/', icon: <FaLinkedin size={20} /> },
  { label: 'Instagram', handle: '@yogesh_kumar.05', href: 'https://instagram.com/yogesh_kumar.05', icon: <FaInstagram size={20} /> },
];

export default function ContactPage() {
  return (
    <div className="overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="bento-card relative h-full p-5 sm:p-10 overflow-visible">
              <div className="absolute inset-0 overflow-hidden rounded-[inherit] pointer-events-none">
                <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-[rgb(var(--accent)/0.08)] blur-3xl" />
              </div>
              <div className="relative">
                <span className="section-kicker">The Next Chapter</span>
                <h2 className="mt-4 font-display text-[2.75rem] font-bold leading-[0.95] tracking-tight text-[rgb(var(--text))] sm:text-[4rem] lg:text-[5.5rem]">
                  Let's build something <span className="text-gradient">worth remembering.</span>
                </h2>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-[rgb(var(--text-muted))] sm:text-lg">
                  I'm a final-year CSE student and Software Developer Intern at Nexovian, always excited about impactful products, clean engineering, and ambitious teams. If you have an opportunity or idea — let's talk.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Magnetic>
                    <a href="https://www.linkedin.com/in/yogesh-kumar-mallik-1254281b2/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl bg-accent px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:shadow-glow">
                      <FiMail /> Connect on LinkedIn <FiArrowUpRight />
                    </a>
                  </Magnetic>
                  <a href="/Yogesh_Kumar_Mallik_Resume.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl border border-[rgb(var(--border)/0.7)] bg-[rgb(var(--surface)/0.35)] px-6 py-3.5 text-sm font-semibold text-[rgb(var(--text))] transition hover:border-[rgb(var(--accent)/0.4)] hover:text-accent">
                    <FiDownload /> Download Resume
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-1 lg:gap-4">
              {socials.map((s) => (
                <motion.a key={s.label} href={s.href} target="_blank" rel="noreferrer" whileHover={{ y: -3 }} className="bento-card group flex flex-col items-center gap-2 p-3 text-center sm:flex-row sm:gap-4 sm:p-5 sm:text-left lg:p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[rgb(var(--accent)/0.1)] text-accent ring-1 ring-[rgb(var(--accent)/0.2)] transition group-hover:bg-[rgb(var(--accent)/0.16)] sm:h-12 sm:w-12">{s.icon}</div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[rgb(var(--text))] sm:text-base">{s.label}</p>
                    <p className="hidden truncate text-sm text-[rgb(var(--text-muted))] sm:block">{s.handle}</p>
                  </div>
                  <FiArrowUpRight className="hidden shrink-0 text-[rgb(var(--text-muted))] transition group-hover:text-accent sm:block" />
                </motion.a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}