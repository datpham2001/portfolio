import { useEffect, useRef } from 'react';
import { STACK } from '../data';

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

export default function TechStack() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            rootRef.current?.querySelectorAll('.stack-chip').forEach((el, i) => {
              setTimeout(() => el.classList.add('in'), i * 55);
            });
            io.disconnect();
          }
        });
      },
      { threshold: 0.15 },
    );
    if (rootRef.current) io.observe(rootRef.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="stack" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-index">02 / stack</span>
          <h2 className="section-title">
            Core technologies <em>— tools I reach for daily.</em>
          </h2>
        </div>

        <div className="stack-chips" ref={rootRef}>
          {STACK.map(s => (
            <div key={s.label} className="stack-chip">
              <img
                src={`${DEVICON}/${s.icon}`}
                alt={s.label}
                width={28}
                height={28}
                loading="lazy"
              />
              <span className="stack-chip-name">{s.label}</span>
              <span className="stack-chip-tag">{s.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
