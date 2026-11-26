import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Particles from 'react-tsparticles';
import { loadSlim } from 'tsparticles-slim';

const SECTION_TINTS = {
  home: { a: 'var(--accent)', b: '56 189 248' },
  journey: { a: '168 85 247', b: 'var(--accent)' },
  capabilities: { a: '56 189 248', b: '99 102 241' },
  projects: { a: '251 191 36', b: 'var(--accent)' },
  proof: { a: '52 211 153', b: '56 189 248' },
  contact: { a: 'var(--accent)', b: '244 114 182' },
};

export default function AmbientBackground({ theme, activeSection = 'home' }) {
  const [mouse, setMouse] = useState({ x: -9999, y: -9999 });
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches);
  useEffect(() => {
    const mql = window.matchMedia('(max-width: 768px)');
    const onChange = (e) => setIsMobile(e.matches);
    mql.addEventListener?.('change', onChange);
    return () => mql.removeEventListener?.('change', onChange);
  }, []);
  useEffect(() => {
    if (isMobile) return;
    const onMove = (e) => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [isMobile]);
  const particlesInit = useCallback(async (engine) => { await loadSlim(engine); }, []);
  const isDark = theme === 'dark';
  const accent = isDark ? '#64ffda' : '#0d9488';
  const bg = isDark ? '#07111f' : '#f7fafc';
  const tint = SECTION_TINTS[activeSection] || SECTION_TINTS.home;
  const spotlight = isDark
    ? `radial-gradient(600px circle at ${mouse.x}px ${mouse.y}px, rgba(100,255,218,0.07), transparent 72%)`
    : `radial-gradient(600px circle at ${mouse.x}px ${mouse.y}px, rgba(13,148,136,0.08), transparent 72%)`;

  const options = useMemo(() => ({
    fullScreen: { enable: true, zIndex: 0 },
    background: { color: bg },
    fpsLimit: isMobile ? 40 : 60,
    particles: {
      number: { value: isMobile ? (isDark ? 18 : 12) : (isDark ? 45 : 28), density: { enable: true, area: 1100 } },
      color: { value: accent },
      shape: { type: 'circle' },
      opacity: { value: isDark ? 0.2 : 0.16 },
      size: { value: { min: 1, max: 2.2 } },
      links: { enable: !isMobile, distance: 140, color: accent, opacity: isDark ? 0.12 : 0.1, width: 1 },
      move: { enable: true, speed: isMobile ? 0.25 : 0.35, direction: 'none', outModes: { default: 'out' } },
    },
    interactivity: {
      events: { onHover: { enable: !isMobile, mode: 'grab' }, resize: true },
      modes: { grab: { distance: 170, links: { opacity: isDark ? 0.35 : 0.25, color: accent } } },
    },
    detectRetina: true,
  }), [accent, bg, isDark, isMobile]);

  const orbA = tint.a === 'var(--accent)' ? 'rgb(var(--accent)/0.14)' : `rgb(${tint.a} / 0.14)`;
  const orbB = tint.b === 'var(--accent)' ? 'rgb(var(--accent)/0.12)' : `rgb(${tint.b} / 0.12)`;

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full blur-[110px] animate-float transition-[background-color] duration-700" style={{ backgroundColor: orbA }} />
        <div className="absolute top-[35%] -right-20 h-96 w-96 rounded-full blur-[130px] animate-float-slow transition-[background-color] duration-700" style={{ backgroundColor: orbB }} />
        <div className="absolute bottom-[-10%] left-[30%] h-72 w-72 rounded-full blur-[110px] animate-float transition-[background-color] duration-700" style={{ backgroundColor: orbA, animationDelay: '2s' }} />
        <div className="absolute inset-0 transition-[background] duration-700" style={{ background: `radial-gradient(ellipse at 50% 0%, ${orbA}, transparent 55%)`, opacity: 0.45 }} />
      </div>
      <div className="pointer-events-none fixed inset-0 z-[1]" style={{ background: spotlight }} />
      <div className="pointer-events-none fixed inset-0 z-[1] opacity-[0.28] dark:opacity-[0.18]" style={{ backgroundImage: `linear-gradient(rgb(var(--grid) / 0.08) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--grid) / 0.08) 1px, transparent 1px)`, backgroundSize: '64px 64px', maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)', WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)' }} />
      <Particles id="ambient-particles" init={particlesInit} className="z-0" options={options} />
    </>
  );
}