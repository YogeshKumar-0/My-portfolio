import { useState, useEffect } from 'react';

export function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    const observed = new Map();

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    };

    let mo;
    const attach = () => {
      sectionIds.forEach((id) => {
        if (observed.has(id)) return;
        const el = document.getElementById(id);
        if (!el) return;
        const observer = new IntersectionObserver(handleIntersect, {
          rootMargin: '-20% 0px -60% 0px',
          threshold: 0,
        });
        observer.observe(el);
        observed.set(id, { observer, el });
      });
      if (mo && observed.size === sectionIds.length) mo.disconnect();
    };

    attach();
    mo = new MutationObserver(attach);
    if (observed.size !== sectionIds.length) {
      mo.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      mo.disconnect();
      observed.forEach(({ observer, el }) => observer.unobserve(el));
    };
  }, [sectionIds]);

  return activeSection;
}