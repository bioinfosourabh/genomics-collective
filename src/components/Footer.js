import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="ctn">
        <div className="ft-grid">
          <div>
            <div className="ft-brand"><span className="n-dot" /> Genomics Collective</div>
            <p className="ft-desc">Practitioner-taught computational genomics, through live cohorts and workshops. First course: germline exome, from FASTQ to clinical report.</p>
          </div>
          <div>
            <div className="ft-h">Training</div>
            {[['About', '/about'], ['Programs', '/programs'], ['Method', '/method'], ['Projects', '/projects']].map(([l, h]) => (
              <Link key={h} href={h} className="ft-a">{l}</Link>
            ))}
          </div>
          <div>
            <div className="ft-h">First course</div>
            <Link href="/programs" className="ft-a">Germline exome</Link>
            <Link href="/code/exome" className="ft-a">Copy the code</Link>
            <Link href="/contact" className="ft-a">Join the waitlist</Link>
          </div>
          <div>
            <div className="ft-h">Connect</div>
            <a href="https://www.linkedin.com/company/genomics-collective" className="ft-a" target="_blank" rel="noopener noreferrer">LinkedIn</a>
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
