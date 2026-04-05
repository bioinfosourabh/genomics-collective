import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="ctn">
        <div className="ft-grid">
          <div>
            <div className="ft-brand"><span className="n-dot" /> Genomics Collective</div>
            <p className="ft-desc">Rigorous genomics education for clinicians and researchers. From single-cell analysis to cancer genomics — depth over breadth, always.</p>
          </div>
          <div>
            <div className="ft-h">Training</div>
            {[['About', '/about'], ['Programs', '/programs'], ['Method', '/method'], ['Projects', '/projects']].map(([l, h]) => (
              <Link key={h} href={h} className="ft-a">{l}</Link>
            ))}
          </div>
          <div>
            <div className="ft-h">Services</div>
            {['Analysis', 'Consulting', 'Pipeline Dev', 'Interpretation'].map(l => (
              <Link key={l} href="/services" className="ft-a">{l}</Link>
            ))}
          </div>
          <div>
            <div className="ft-h">Connect</div>
            <Link href="/contact" className="ft-a">Get in touch</Link>
            <Link href="/programs" className="ft-a">Enrollment</Link>
            <Link href="/" className="ft-a">Home</Link>
          </div>
        </div>
        <div className="ft-bot">
          <span>© 2026 Genomics Collective. All rights reserved.</span>
          <span>From sequence to insight.</span>
        </div>
      </div>
    </footer>
  );
}
