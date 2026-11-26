import React from 'react';
import Reveal from '../components/Reveal';

const marqueeSkills = [
  'React.js', 'Next.js', 'Spring Boot', 'AWS', 'Docker', 'PostgreSQL',
  'TypeScript', 'Tailwind CSS', 'FastAPI', 'Jenkins',
];
const infiniteSkills = [...marqueeSkills, ...marqueeSkills];

const skillGroups = [
  { title: 'Programming & Core', skills: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML5', 'CSS3'] },
  { title: 'Backend & Databases', skills: ['Spring Boot', 'Spring Security', 'Hibernate', 'Flask', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Redis'] },
  { title: 'Frontend & UI', skills: ['React.js', 'Next.js', 'Tailwind CSS', 'Bootstrap 5', 'Framer Motion'] },
  { title: 'Cloud, DevOps & Tools', skills: ['AWS (EC2, S3, RDS)', 'Docker', 'Jenkins', 'CI/CD', 'Git & GitHub', 'Postman'] },
];

export default function SkillsPage() {
  return (
    <div className="w-full overflow-hidden">
      <Reveal>
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="section-kicker">Expertise</span>
          <h2 className="section-title mt-3">Technical Skills</h2>
          <div className="section-line" />
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="relative -mx-4 mb-12 overflow-hidden border-y border-[rgb(var(--border)/0.45)] bg-[rgb(var(--bg-muted)/0.35)] py-5 sm:-mx-6 lg:-mx-8">
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-[rgb(var(--bg))] to-transparent sm:w-24" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-[rgb(var(--bg))] to-transparent sm:w-24" />
          <div className="animate-marquee gap-10 px-6 sm:gap-14">
            {infiniteSkills.map((skill, i) => (
              <span key={`${skill}-${i}`} className="font-display text-xl font-bold tracking-tight text-[rgb(var(--text-muted)/0.55)] transition-colors duration-300 hover:text-accent sm:text-2xl">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={index * 0.06}>
            <div className="glass-card h-full rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-[rgb(var(--text))]">
                <span className="mr-2 text-accent">/</span>{group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-[rgb(var(--border)/0.55)] bg-[rgb(var(--bg)/0.45)] px-3 py-1.5 text-sm text-[rgb(var(--text-muted))] transition hover:border-[rgb(var(--accent)/0.35)] hover:text-accent"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}