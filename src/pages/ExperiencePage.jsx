import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiMapPin, FiExternalLink } from 'react-icons/fi';
import Reveal from '../components/Reveal';

const experiences = [
  {
    role: 'Software Developer Intern',
    company: 'Nexovian',
    companyUrl: 'https://nexovian.in',
    period: 'Present',
    location: 'Remote / India',
    type: 'Internship',
    points: [
      'Contributing to real-world software development workflows as part of an engineering team.',
      'Building and refining features with a focus on clean code, usability, and performance.',
      'Collaborating across development tasks while growing hands-on full-stack experience.',
    ],
    current: true,
  },
];

export default function ExperiencePage() {
  return (
    <div className="w-full">
      <Reveal>
        <div className="mb-12 flex flex-col items-center text-center">
          <span className="section-kicker">Career</span>
          <h2 className="section-title mt-3">Experience</h2>
          <div className="section-line" />
        </div>
      </Reveal>

      <div className="mx-auto max-w-3xl space-y-6">
        {experiences.map((exp, index) => (
          <Reveal key={exp.company} delay={index * 0.1}>
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="glass-card relative overflow-hidden rounded-2xl p-6 sm:p-8"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgb(var(--accent)/0.7)] to-transparent" />
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[rgb(var(--accent)/0.12)] text-accent ring-1 ring-[rgb(var(--accent)/0.25)]">
                    <FiBriefcase size={22} />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl font-bold text-[rgb(var(--text))] sm:text-2xl">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="rounded-full bg-[rgb(var(--accent)/0.12)] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-accent ring-1 ring-[rgb(var(--accent)/0.25)]">
                          Current
                        </span>
                      )}
                    </div>
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-base font-medium text-[rgb(var(--text-muted))] transition hover:text-accent"
                    >
                      {exp.company}
                      <FiExternalLink size={14} />
                    </a>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[rgb(var(--text-muted))]">
                      <span className="inline-flex items-center gap-1.5"><FiMapPin size={14} />{exp.location}</span>
                      <span>{exp.type}</span>
                    </div>
                  </div>
                </div>
                <span className="inline-flex w-fit shrink-0 rounded-full border border-[rgb(var(--border)/0.7)] bg-[rgb(var(--bg-muted)/0.7)] px-3 py-1.5 text-sm font-medium text-[rgb(var(--text-muted))]">
                  {exp.period}
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {exp.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-[rgb(var(--text-muted))]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}