import { EXPERIENCE } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="section" style={{ background: 'var(--bg-1)' }}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-index">03 / experience</span>
          <h2 className="section-title">
            Career <em>— six years across infra, tools, and fintech.</em>
          </h2>
        </div>

        <div>
          {EXPERIENCE.map((r, i) => (
            <div key={i} className="xp-row reveal">
              <div className="xp-date">
                <div>{r.start} —</div>
                <div>
                  {r.end === 'now'
                    ? <span className="now">present</span>
                    : r.end}
                </div>
              </div>
              <div>
                <h3 className="xp-title">
                  {r.role} <span className="at">@</span> <span className="co">{r.company}</span>
                </h3>
                <div className="xp-meta mono">{r.meta}</div>
                <ul className="xp-desc">
                  {r.desc.map((d, j) => <li key={j}>{d}</li>)}
                </ul>
                <div className="xp-skills">
                  {r.skills.map(s => <span key={s} className="chip">{s}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
