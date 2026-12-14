'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { RNASEQ_DRAFT } from '@/data/series-flags';

const LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Programs', href: '/programs' },
  { label: 'Method', href: '/method' },
  { label: 'Projects', href: '/projects' },
  // While the RNA-seq page is a draft there is one series, so Code goes straight to it.
  { label: 'Code', href: RNASEQ_DRAFT ? '/code/exome' : '/code' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const isHome = path === '/';

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  useEffect(() => setOpen(false), [path]);

  const navScrolled = scrolled || !isHome;

  return (
    <div className="nav-w">
      <div className={`nav-pill ${navScrolled ? 'scrolled' : ''}`}>
        <Link href="/" className="n-brand">
          <span className="n-dot" /> Genomics Collective
        </Link>
        <div className="n-links" style={open ? {
          display: 'flex', position: 'absolute', top: 'calc(100% + 8px)',
          left: 10, right: 10, flexDirection: 'column', padding: 18,
          background: 'rgba(255,255,255,0.96)', border: '1px solid rgba(0,0,0,0.05)',
          borderRadius: 20, boxShadow: '0 16px 48px rgba(0,0,0,0.08)', gap: 14,
          backdropFilter: 'blur(20px)',
        } : undefined}>
          {LINKS.map(l => (
            <Link key={l.href} href={l.href} className={`n-link ${path === l.href ? 'active' : ''}`}
              onClick={() => setOpen(false)} style={open ? { color: 'var(--ink-55)', fontSize: 14 } : undefined}>
              {l.label}
            </Link>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <Link href="/contact" className="n-cta">Join the waitlist</Link>
          <button className="n-toggle" onClick={() => setOpen(v => !v)} aria-label="Menu">
            {open ? '×' : '☰'}
          </button>
        </div>
      </div>
    </div>
  );
}
