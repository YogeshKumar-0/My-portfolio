import React from 'react';
import { motion } from 'framer-motion';
import { FiLayout, FiServer, FiCloud, FiCpu, FiZap, FiLayers } from 'react-icons/fi';
import Reveal from '../components/Reveal';

const caps = [
  {
    icon: <FiLayout size={24} />,
    title: 'Frontend Engineering',
    desc: 'Crafting responsive, animated, accessible interfaces that feel fast and intentional.',
    deliver: 'I can deliver: landing pages, dashboards, design systems, interactive UI.',
    tools: ['React', 'Next.js', 'Tailwind', 'Framer Motion'],
    span: 'md:col-span-2',
  },
  {
    icon: <FiServer size={24} />,
    title: 'Backend Systems',
    desc: 'Designing reliable APIs, auth flows, and data models with performance in mind.',
    deliver: 'I can deliver: REST APIs, auth, database design, integrations.',
    tools: ['Spring Boot', 'FastAPI', 'PostgreSQL', 'JWT'],
    span: '',
  },
  {
    icon: <FiCloud size={24} />,
    title: 'Cloud & DevOps',
    desc: 'Deploying and shipping with modern CI/CD and cloud fundamentals.',
    deliver: 'I can deliver: deployments, CI/CD pipelines, containerized apps.',
    tools: ['AWS', 'Docker', 'Jenkins', 'Git'],
    span: '',
  },
  {
    icon: <FiCpu size={24} />,
    title: 'AI / IoT Builds',
    desc: 'Exploring intelligent systems — from LLM workflows to ESP32-based real-time detection.',
    deliver: 'I can deliver: AI prototypes, IoT monitoring, smart automations.',
    tools: ['Groq/LLMs', 'YOLOv5', 'ESP32', 'OpenCV'],
    span: 'md:col-span-2',
  },
];

const principles = [
  { icon: <FiZap />, text: 'Performance-first mindset' },
  { icon: <FiLayers />, text: 'Clean, scalable architecture' },
  { icon: <FiLayout />, text: 'Design-engineering blend' },
];

export default function CapabilitiesPage() {
  return (
    <div className="overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-6 sm:mb-10 lg:mb-12 max-w-3xl">
            <span className="section-kicker">Capabilities</span>
            <h2 className="section-title mt-3">What I bring <span className="text-[rgb(var(--text-muted)/0.6)]">to the table.</span></h2>
            <p className="mt-5 text-base leading-relaxed text-[rgb(var(--text-muted))] sm:text-lg">
              Not just a stack list — these are the areas where I build, learn, and ship. I like owning the full journey from idea to deployed product.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3">
          {caps.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06} className={c.span}>
              <motion.div whileHover={{ y: -5 }} className="bento-card group h-full p-5 sm:p-7">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[rgb(var(--accent)/0.08)] blur-2xl transition duration-500 group-hover:bg-[rgb(var(--accent)/0.16)]" />
                <div className="relative">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgb(var(--accent)/0.1)] text-accent ring-1 ring-[rgb(var(--accent)/0.2)]">{c.icon}</div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[rgb(var(--text))] sm:text-2xl">{c.title}</h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[rgb(var(--text-muted))]">{c.desc}</p>
                  <p className="mt-3 text-sm font-medium text-accent/90">{c.deliver}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {c.tools.map((t) => (
                      <span key={t} className="rounded-lg border border-[rgb(var(--border)/0.5)] bg-[rgb(var(--bg)/0.35)] px-3 py-1.5 text-xs font-medium text-[rgb(var(--text-muted))]">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:mt-4 sm:grid-cols-3 sm:gap-3">
            {principles.map((p) => (
              <div key={p.text} className="flex items-center gap-2.5 rounded-2xl border border-[rgb(var(--border)/0.4)] bg-[rgb(var(--surface)/0.3)] px-3 py-2.5 text-xs font-medium text-[rgb(var(--text-muted))] sm:gap-3 sm:px-4 sm:py-3 sm:text-sm">
                <span className="text-accent shrink-0">{p.icon}</span><span className="leading-snug">{p.text}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 bento-card flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="text-sm font-semibold text-[rgb(var(--text))]">Currently building at <span className="text-accent">Nexovian</span> · Open to impactful opportunities</p>
              <p className="mt-1 text-sm text-[rgb(var(--text-muted))]">Final-year CSE student ready to bring energy, ownership, and full-stack skills to the right team.</p>
            </div>
            <a href="https://www.linkedin.com/in/yogesh-kumar-mallik-1254281b2/" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-slate-950 transition hover:shadow-glow hover:-translate-y-0.5">Let's connect</a>
          </div>
        </Reveal>
      </div>
    </div>
  );
}