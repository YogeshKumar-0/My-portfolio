import React from 'react';
import { FaCamera, FaPlane, FaBook, FaGamepad, FaUtensils, FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import Reveal from '../components/Reveal';

const hobbies = [
  { icon: <FaCamera size={22} />, label: 'Photography' },
  { icon: <FaPlane size={22} />, label: 'Traveling' },
  { icon: <FaBook size={22} />, label: 'Reading' },
  { icon: <FaGamepad size={22} />, label: 'Gaming' },
  { icon: <FaUtensils size={22} />, label: 'Cooking' },
];

export default function AboutPage() {
  return (
    <div className="w-full">
      <Reveal>
        <div className="mb-12 flex flex-col items-center text-center">
          <span className="section-kicker">Introduction</span>
          <h2 className="section-title mt-3">About Me</h2>
          <div className="section-line" />
        </div>
      </Reveal>

      <div className="mx-auto max-w-4xl space-y-6">
        <Reveal delay={0.05}>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="glass-card rounded-2xl p-6 sm:p-7">
              <p className="section-kicker mb-3">My Story</p>
              <p className="text-[15px] leading-relaxed text-[rgb(var(--text-muted))] sm:text-base">
                I'm <span className="font-medium text-[rgb(var(--text))]">Yogesh Kumar Mallik</span>, a final-year Computer Science undergraduate
                and <span className="font-medium text-accent">Software Developer Intern at Nexovian</span>. I enjoy building performant applications
                that combine clean UI architecture with efficient APIs and real-time capabilities.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-6 sm:p-7">
              <p className="section-kicker mb-3">Professional Target</p>
              <p className="text-[15px] leading-relaxed text-[rgb(var(--text-muted))] sm:text-base">
                I'm focused on strengthening my expertise in React.js, Spring Boot, cloud infrastructure, and distributed systems.
                My goal is to contribute to high-impact engineering teams building scalable, performance-driven products.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="section-kicker mb-2">Let's Connect</p>
                <h3 className="font-display text-xl font-bold text-[rgb(var(--text))] sm:text-2xl">Open to opportunities and collaborations.</h3>
                <p className="mt-2 text-sm text-[rgb(var(--text-muted))] sm:text-base">Feel free to reach out for internships, full-time roles, or interesting projects.</p>
              </div>
              <div className="flex shrink-0 gap-3">
                <a href="https://www.linkedin.com/in/yogesh-kumar-mallik-1254281b2/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:shadow-glow">
                  <FaLinkedin /> LinkedIn <FiArrowUpRight />
                </a>
                <a href="https://github.com/YogeshKumar-0" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-[rgb(var(--border)/0.7)] px-5 py-3 text-sm font-semibold text-[rgb(var(--text))] transition hover:border-[rgb(var(--accent)/0.4)] hover:text-accent">
                  <FaGithub /> GitHub
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="pt-4">
            <h3 className="mb-6 text-center font-display text-xl font-semibold text-[rgb(var(--text))]">Beyond Code</h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
              {hobbies.map((hobby) => (
                <div
                  key={hobby.label}
                  className="glass-card flex flex-col items-center gap-3 rounded-2xl px-4 py-5 text-[rgb(var(--text-muted))] transition duration-300 hover:-translate-y-1 hover:text-accent"
                >
                  <div className="text-accent">{hobby.icon}</div>
                  <span className="text-sm font-medium">{hobby.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}