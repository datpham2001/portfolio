import { useState } from 'react';
import { PROJECTS } from '../data';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const cats = ['All', ...new Set(PROJECTS.map(p => p.category))];
  const counts = Object.fromEntries(
    cats.map(c => [c, c === 'All' ? PROJECTS.length : PROJECTS.filter(p => p.category === c).length]),
  );
  const filtered = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-index">04 / projects</span>
          <h2 className="section-title">
            Selected work <em>— systems I've designed and shipped.</em>
          </h2>
        </div>

        <div className="proj-filters reveal">
          {cats.map(c => (
            <button
              key={c}
              className={filter === c ? 'active' : ''}
              onClick={() => setFilter(c)}
            >
              {c.toLowerCase()}<span className="count">({counts[c]})</span>
            </button>
          ))}
        </div>

        <div className="proj-list">
          {filtered.map((p, i) => (
            <a
              key={p.id}
              href="#"
              className="proj-row reveal"
              onClick={e => e.preventDefault()}
            >
              <div className="proj-num mono">{String(i + 1).padStart(2, '0')}</div>
              <div className="proj-body">
                <h3 className="proj-title">{p.title}</h3>
                <p className="proj-desc">{p.desc}</p>
              </div>
              <div className="proj-thumb">
                <img src={p.image} alt="" loading="lazy" />
              </div>
              <div className="proj-meta">
                <div className="tags">
                  {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
                <div>
                  <span className="cat">{p.category}</span> · {p.year}{' '}
                  <span className="proj-arrow">↗</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
