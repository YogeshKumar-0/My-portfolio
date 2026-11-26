import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { FiArrowUp } from 'react-icons/fi';

const socials = [
  { href: 'https://github.com/YogeshKumar-0', label: 'GitHub', icon: FaGithub },
  { href: 'https://www.linkedin.com/in/yogesh-kumar-mallik-1254281b2/', label: 'LinkedIn', icon: FaLinkedin },
  { href: 'https://instagram.com/yogesh_kumar.05', label: 'Instagram', icon: FaInstagram },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[rgb(var(--border)/0.45)] bg-[rgb(var(--bg-muted)/0.35)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 sm:px-6 lg:px-8">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--border)/0.6)] bg-[rgb(var(--surface)/0.5)] px-4 py-2 text-sm text-[rgb(var(--text-muted))] transition hover:border-[rgb(var(--accent)/0.4)] hover:text-accent"
          aria-label="Back to top"
        >
          <FiArrowUp /> Back to top
        </button>

        <div className="flex items-center gap-3">
          {socials.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[rgb(var(--border)/0.55)] bg-[rgb(var(--surface)/0.45)] text-[rgb(var(--text-muted))] transition hover:-translate-y-1 hover:border-[rgb(var(--accent)/0.4)] hover:text-accent"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>

        <div className="text-center">
          <p className="text-sm text-[rgb(var(--text-muted))]">
            &copy; {new Date().getFullYear()} Yogesh Kumar Mallik. Built with care.
          </p>
          <p className="mt-1 text-xs text-[rgb(var(--text-muted))]">
            Final Year CSE &middot; Software Developer Intern at <span className="text-accent">Nexovian</span>
          </p>
        </div>
      </div>
    </footer>
  );
}