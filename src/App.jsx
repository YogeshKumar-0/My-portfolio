import React, { Suspense, lazy, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AmbientBackground from './components/SnowBackground';
import SectionDots from './components/SectionDots';
import HomePage from './pages/HomePage';
import { useActiveSection } from './components/useActiveSection';

const JourneyPage = lazy(() => import('./pages/JourneyPage'));
const CapabilitiesPage = lazy(() => import('./pages/CapabilitiesPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProofPage = lazy(() => import('./pages/ProofPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

const SECTION_IDS = ['home', 'journey', 'capabilities', 'projects', 'proof', 'contact'];

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark';
  const stored = localStorage.getItem('theme');
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#07111f' : '#f7fafc');
  }, [theme]);

  return (
    <div className="grain relative min-h-screen overflow-x-hidden bg-[rgb(var(--bg))] text-[rgb(var(--text))] transition-colors duration-300">
      <AmbientBackground theme={theme} activeSection={activeSection} />
      <Navbar activeSection={activeSection} theme={theme} setTheme={setTheme} />
      <SectionDots activeSection={activeSection} />
      <main className="relative z-10">
        <section id="home" className="scroll-mt-24"><HomePage /></section>
        <Suspense fallback={<div className="py-20" />}>
          <section id="journey" className="scroll-mt-24"><JourneyPage /></section>
          <section id="capabilities" className="scroll-mt-24"><CapabilitiesPage /></section>
          <section id="projects" className="scroll-mt-24"><ProjectsPage /></section>
          <section id="proof" className="scroll-mt-24"><ProofPage /></section>
          <section id="contact" className="scroll-mt-24"><ContactPage /></section>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}