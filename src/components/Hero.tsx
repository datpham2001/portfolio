import { useTypewriter } from '../hooks/useTypewriter';
import { useMagnetic } from '../hooks/useMagnetic';
import { TYPE_PHRASES } from '../data';

export default function Hero() {
  const tw = useTypewriter(TYPE_PHRASES);
  const btn1 = useMagnetic(0.25);
  const btn2 = useMagnetic(0.25);

  return (
    <section id="work" className="hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="hero-layout">
          {/* Left column */}
          <div>
            <div className="hero-meta reveal">
              <span className="status">
                <span className="pulse" />
                available for work · Q2 2026
              </span>
              <span>·</span>
              <span>37.7749° N, 122.4194° W</span>
            </div>

            <h1 className="hero-title reveal d1">
              Software engineer<br />
              building <span className="accent">robust systems</span><br />
              <span className="quiet">&amp; interfaces people like using.</span>
            </h1>

            <div className="hero-tw reveal d2">
              <span className="prompt">$</span>
              <span className="label">focus —&gt;</span>
              <span>{tw}<span className="caret" /></span>
            </div>

            <p className="hero-sub reveal d3">
              Six years bridging complex backend architecture and seamless frontend experiences.
              Currently exploring the intersection of distributed systems and AI-assisted developer tooling.
            </p>

            <div className="hero-actions reveal d4">
              <a ref={btn1} href="#projects" className="btn btn-primary">
                <span className="sq" /> view selected work
              </a>
              <a ref={btn2} href="#contact" className="btn">
                <span className="sq" /> open channel
              </a>
            </div>

            <div className="hero-socials reveal d5">
              <a href="https://github.com" target="_blank" rel="noreferrer">
                github <span className="arrow">↗</span>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                linkedin <span className="arrow">↗</span>
              </a>
              <a href="mailto:hello@jordan.dev">
                email <span className="arrow">↗</span>
              </a>
              <a href="/resume.pdf">
                resume.pdf <span className="arrow">↗</span>
              </a>
            </div>
          </div>

          {/* Right column — terminal */}
          <div className="hero-side reveal d3">
            <div className="term">
              <div className="term-head">
                <div className="lights"><span /><span /><span /></div>
                <span>~/portfolio</span>
                <span className="path">dev.ts — 48L</span>
              </div>
              <div className="term-body">
                <div><span className="c">// currently shipping</span></div>
                <div><span className="k">const</span> <span className="s">me</span> <span className="p">=</span> <span className="p">{'{'}</span></div>
                <div className="pl"><span className="s">role</span><span className="p">:</span> <span className="n">'Staff Engineer'</span><span className="p">,</span></div>
                <div className="pl"><span className="s">focus</span><span className="p">:</span> <span className="n">'distributed systems'</span><span className="p">,</span></div>
                <div className="pl"><span className="s">stack</span><span className="p">:</span> <span className="p">[</span><span className="n">'Go'</span><span className="p">,</span> <span className="n">'TS'</span><span className="p">,</span> <span className="n">'k8s'</span><span className="p">]</span><span className="p">,</span></div>
                <div className="pl"><span className="s">available</span><span className="p">:</span> <span className="k">true</span><span className="p">,</span></div>
                <div><span className="p">{'}'}</span></div>
                <div style={{ marginTop: '0.5rem' }}>
                  <span className="k">$</span> <span className="c">node run.ts --watch</span>
                  <span className="caret" style={{ marginLeft: 4 }} />
                </div>
              </div>
              <div className="term-metrics">
                <div>
                  <div className="v tnum">38<span className="accent">ms</span></div>
                  <div className="l">p99 latency</div>
                </div>
                <div>
                  <div className="v tnum">2M<span className="accent">+</span></div>
                  <div className="l">daily users</div>
                </div>
                <div>
                  <div className="v tnum">99.98<span className="accent">%</span></div>
                  <div className="l">uptime ytd</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
