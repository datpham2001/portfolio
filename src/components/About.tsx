export default function About() {
  return (
    <section id="about" className="about-intro">
      <div className="container">

        {/* Top rule + eyebrow */}
        <div className="about-intro-eyebrow reveal">
          <span className="about-intro-line" aria-hidden="true" />
          <span className="about-intro-label">// background</span>
        </div>

        {/* Main grid */}
        <div className="about-intro-grid">

          {/* Left — prose */}
          <div className="about-intro-prose reveal">
            <p className="about-intro-lead">
              Six years building at the intersection of infrastructure and
              product — where backend performance meets the interfaces people
              actually use.
            </p>
            <p>
              I specialize in distributed systems design, high-throughput API
              platforms, and the tooling that keeps complex services observable
              and operable at scale. I believe a great system is one that is
              understood — not just by machines, but by the humans who extend
              and depend on it.
            </p>
            <p>
              Currently focused on the intersection of AI and developer
              productivity. Available for staff+ IC roles and technical advisory.
            </p>

            {/* Stat strip */}
            <div className="about-intro-stats reveal d2">
              <div className="about-intro-stat">
                <span className="v tnum">6<span className="plus">+</span></span>
                <span className="l">years exp.</span>
              </div>
              <div className="about-intro-divider" aria-hidden="true" />
              <div className="about-intro-stat">
                <span className="v tnum">40<span className="plus">+</span></span>
                <span className="l">projects shipped</span>
              </div>
              <div className="about-intro-divider" aria-hidden="true" />
              <div className="about-intro-stat">
                <span className="v tnum">15<span className="plus">+</span></span>
                <span className="l">technologies</span>
              </div>
            </div>
          </div>

          {/* Right — currently.log card */}
          <div className="reveal d2">
            <div className="now-card">
              <div className="head">currently.log</div>
              <ul>
                <li><span className="k">working</span><span>Distributed cache layer for 2M DAU platform</span></li>
                <li><span className="k">reading</span><span>Designing Data-Intensive Applications (re-read)</span></li>
                <li><span className="k">building</span><span>CLI tool for Kafka consumer-lag diagnostics</span></li>
                <li><span className="k">learning</span><span>Rust async runtimes · vector databases</span></li>
                <li><span className="k">listening</span><span>Ambient · lo-fi · the occasional DnB</span></li>
                <li><span className="k">location</span><span>San Francisco, CA · UTC−8</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
