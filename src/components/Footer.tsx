export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-inner">
          <div>
            <div style={{
              fontFamily: 'var(--f-sans)',
              fontSize: 34,
              fontWeight: 500,
              letterSpacing: '-0.025em',
              lineHeight: 1.1,
              marginBottom: '1.25rem',
            }}>
              let's build<br />
              <span style={{ color: 'var(--accent)' }}>something good.</span>
            </div>
            <a href="mailto:hello@jordan.dev" className="btn btn-primary">
              <span className="sq" /> hello@jordan.dev
            </a>
          </div>

          <div className="col">
            <h4>elsewhere</h4>
            <a href="https://github.com" target="_blank" rel="noreferrer">github ↗</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">linkedin ↗</a>
            <a href="https://x.com" target="_blank" rel="noreferrer">x ↗</a>
            <a href="/resume.pdf">resume.pdf ↗</a>
          </div>

          <div className="col">
            <h4>site</h4>
            <a href="#work">hero</a>
            <a href="#stack">stack</a>
            <a href="#experience">experience</a>
            <a href="#projects">projects</a>
            <a href="#about">about</a>
          </div>
        </div>

        <div className="footer-foot">
          <div>© {year} jordan.dev — crafted in sf</div>
          <div className="ascii">[ built with care · designed in figma · deployed on vercel ]</div>
          <div className="mono">v4.2.0</div>
        </div>
      </div>
    </footer>
  );
}
