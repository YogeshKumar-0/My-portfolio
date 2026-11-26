import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';

const NAV_LINKS = [
  { name: 'Start', id: 'home' },
  { name: 'Journey', id: 'journey' },
  { name: 'Capabilities', id: 'capabilities' },
  { name: 'Projects', id: 'projects' },
  { name: 'Proof', id: 'proof' },
  { name: 'Contact', id: 'contact' },
];

export default function Navbar({ activeSection, theme, setTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 88, behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <>
      <motion.div className="fixed top-0 left-0 right-0 z-[70] h-[2px] origin-left bg-accent shadow-[0_0_14px_rgb(var(--accent)/0.8)]" style={{ scaleX }} />
      <motion.header initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.35 }} className="fixed inset-x-0 top-0 z-50 px-3 sm:px-5">
        <nav className={`mx-auto mt-3 flex h-[64px] max-w-7xl items-center justify-between rounded-2xl px-4 sm:px-5 transition-all duration-300 ${scrolled ? 'border border-[rgb(var(--border)/0.5)] bg-[rgb(var(--nav-bg)/0.72)] shadow-[0_10px_40px_rgb(var(--shadow)/0.12)] backdrop-blur-xl dark:shadow-[0_10px_40px_rgb(var(--shadow)/0.4)]' : 'bg-transparent'}`}>
          <button onClick={() => scrollToSection('home')} className="group flex items-center gap-2 font-display text-base font-bold tracking-tight text-[rgb(var(--text))] sm:text-lg">
            <span className="relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-[rgb(var(--accent)/0.12)] text-sm text-accent ring-1 ring-[rgb(var(--accent)/0.25)]">
              <span className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--accent)/0.2)] to-transparent opacity-0 transition group-hover:opacity-100" />
              YM
            </span>
            <span className="hidden sm:inline">Yogesh<span className="text-accent">.dev</span></span>
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const active = activeSection === link.id;
              return (
                <button key={link.id} onClick={() => scrollToSection(link.id)} className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition ${active ? 'text-accent' : 'text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text))]'}`}>
                  {link.name}
                  {active && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-xl bg-[rgb(var(--accent)/0.1)] ring-1 ring-[rgb(var(--accent)/0.15)]" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => setTheme((p) => (p === 'dark' ? 'light' : 'dark'))} className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[rgb(var(--border)/0.6)] bg-[rgb(var(--surface)/0.5)] text-[rgb(var(--text-muted))] transition hover:border-[rgb(var(--accent)/0.4)] hover:text-accent" aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
              {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>
            <button onClick={() => setIsOpen((v) => !v)} className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[rgb(var(--border)/0.6)] bg-[rgb(var(--surface)/0.5)] text-[rgb(var(--text-muted))] transition hover:text-accent md:hidden" aria-label="Toggle menu" aria-expanded={isOpen}>
              {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {isOpen && (
            <>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-[rgb(var(--bg)/0.45)] backdrop-blur-sm md:hidden" onClick={() => setIsOpen(false)} />
              <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="absolute inset-x-3 top-[84px] z-50 rounded-2xl border border-[rgb(var(--border)/0.55)] bg-[rgb(var(--surface)/0.95)] p-3 shadow-2xl backdrop-blur-xl md:hidden">
                {NAV_LINKS.map((link) => {
                  const active = activeSection === link.id;
                  return (
                    <button key={link.id} onClick={() => scrollToSection(link.id)} className={`block w-full rounded-xl px-4 py-3 text-left text-[15px] font-medium transition ${active ? 'bg-[rgb(var(--accent)/0.1)] text-accent' : 'text-[rgb(var(--text-muted))] hover:bg-[rgb(var(--bg-muted)/0.7)] hover:text-[rgb(var(--text))]'}`}>
                      {link.name}
                    </button>
                  );
                })}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}