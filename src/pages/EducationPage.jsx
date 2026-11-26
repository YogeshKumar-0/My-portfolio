import React from 'react';
import { motion } from 'framer-motion';
import Reveal from '../components/Reveal';

const educationData = [
  {
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    institution: 'Pimpri Chinchwad University, Pune',
    years: '2023 - 2027 (Expected)',
    score: '8.5 / 10.00 CGPA',
  },
  {
    degree: 'Higher Secondary Schooling (Class XII)',
    institution: 'D.A.V. Public School, Bariatu, Ranchi',
    years: '2021 - 2023',
    score: '77%',
  },
  {
    degree: 'Secondary Schooling (Class X)',
    institution: 'D.A.V. Public School, Bariatu, Ranchi',
    years: '2011 - 2021',
    score: '90%',
  },
];

export default function EducationPage() {
  return (
    <div className="w-full">
      <Reveal>
        <div className="mb-12 flex flex-col items-center text-center">
          <span className="section-kicker">Academic</span>
          <h2 className="section-title mt-3">Education Journey</h2>
          <div className="section-line" />
        </div>
      </Reveal>

      <div className="mx-auto max-w-3xl">
        <div className="relative ml-3 border-l border-[rgb(var(--border)/0.6)] pl-8 sm:ml-4 sm:pl-10">
          {educationData.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="relative mb-8 last:mb-0"
            >
              <div className="absolute -left-[41px] top-6 h-4 w-4 rounded-full border-4 border-[rgb(var(--bg))] bg-accent shadow-[0_0_0_4px_rgb(var(--accent)/0.12)] sm:-left-[49px]" />
              <div className="glass-card rounded-2xl p-6 transition duration-300 hover:-translate-y-1">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <h3 className="font-display text-lg font-bold text-[rgb(var(--text))] sm:text-xl">{edu.degree}</h3>
                  <span className="inline-flex w-fit shrink-0 rounded-full bg-[rgb(var(--accent)/0.1)] px-3 py-1 text-xs font-medium text-accent ring-1 ring-[rgb(var(--accent)/0.2)]">
                    {edu.years}
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium text-[rgb(var(--text-muted))] sm:text-base">{edu.institution}</p>
                <div className="mt-4 inline-flex rounded-lg border border-[rgb(var(--border)/0.55)] bg-[rgb(var(--bg-muted)/0.55)] px-3 py-1.5 text-sm text-[rgb(var(--text-muted))]">
                  <span className="font-semibold text-[rgb(var(--text))]">Grade:&nbsp;</span>{edu.score}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}