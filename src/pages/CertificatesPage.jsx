import React from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { FiAward } from 'react-icons/fi';
import Reveal from '../components/Reveal';

const certificateData = [
  { name: 'IBM Machine Learning Professional Certificate (2026)', url: 'https://coursera.org/', issuer: 'IBM' },
  { name: 'Software Engineering Specialization, HKUST (Coursera 2025)', url: 'https://coursera.org/verify/specialization/SL67DW63RDI8', issuer: 'HKUST' },
  { name: 'AWS Academy Data Engineering Virtual Internship, AICTE EduSkills (2024)', url: 'https://coursera.org/', issuer: 'AWS Academy' },
  { name: 'Oracle Cloud Infrastructure AI Foundations Associate', url: 'https://coursera.org/', issuer: 'Oracle' },
];

export default function CertificatesPage() {
  return (
    <div className="w-full">
      <Reveal>
        <div className="mb-12 flex flex-col items-center text-center">
          <span className="section-kicker">Achievements</span>
          <h2 className="section-title mt-3">Certifications</h2>
          <div className="section-line" />
        </div>
      </Reveal>

      <div className="mx-auto max-w-3xl space-y-4">
        {certificateData.map((cert, index) => (
          <Reveal key={cert.name} delay={index * 0.06}>
            <a
              href={cert.url}
              target="_blank"
              rel="noreferrer"
              className="glass-card group flex items-center gap-4 rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:shadow-glow sm:p-6"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[rgb(var(--accent)/0.1)] text-accent ring-1 ring-[rgb(var(--accent)/0.2)]">
                <FiAward size={20} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-semibold text-[rgb(var(--text))] transition group-hover:text-accent sm:text-base">
                  {cert.name}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[rgb(var(--text-muted))]">{cert.issuer}</p>
              </div>
              <FaExternalLinkAlt className="shrink-0 text-[rgb(var(--text-muted))] transition group-hover:text-accent" size={14} />
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  );
}