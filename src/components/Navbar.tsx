import { useState, useEffect } from 'react';
import { NAV_LINKS } from '../data';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('work');

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
      const ids = NAV_LINKS.map(l => l.id);
      const y = window.scrollY + 120;
      let found = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) found = id;
      }
      setActive(found);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#work" className="nav-logo">
          <span className="dot" />
          <span>jordan.dev</span>
          <span style={{ color: 'var(--fg-4)' }}>/</span>
          <span style={{ color: 'var(--fg-3)' }}>portfolio</span>
        </a>

        <div className="nav-links">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              data-idx={String(i + 1).padStart(2, '0')}
              className={active === l.id ? 'active' : ''}
            >
              {l.label}
            </a>
          ))}
        </div>

        <a href="#contact" className="btn" style={{ padding: '0.48rem 0.85rem' }}>
          <span className="sq" /> get in touch
        </a>
      </div>
    </nav>
  );
}
