'use client';
import { useState, useEffect, useRef, useCallback } from 'react';

export function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  // armed stays false on the server and until the page's scripts run, so content is
  // visible without JavaScript; only then is anything below the fold hidden for its reveal.
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) { setV(true); setArmed(true); return; }
    setArmed(true);
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } }, { threshold });
    obs.observe(el); return () => obs.disconnect();
  }, [threshold]);
  return [ref, v || !armed];
}

export function R({ children, d = 0, className = '' }) {
  const [ref, v] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: v ? 1 : 0,
      transform: v ? 'translateY(0)' : 'translateY(28px)',
      transition: `opacity 0.9s cubic-bezier(0.22,1,0.36,1) ${d}s, transform 0.9s cubic-bezier(0.22,1,0.36,1) ${d}s`,
    }}>{children}</div>
  );
}

export function SlideIn({ children, d = 0, direction = 'right' }) {
  const [ref, v] = useInView(0.15);
  const tx = direction === 'right' ? '60px' : '-60px';
  return (
    <div ref={ref} style={{
      opacity: v ? 1 : 0,
      transform: v ? 'translateX(0)' : `translateX(${tx})`,
      transition: `opacity 1s cubic-bezier(0.22,1,0.36,1) ${d}s, transform 1s cubic-bezier(0.22,1,0.36,1) ${d}s`,
    }}>{children}</div>
  );
}

export function ScaleIn({ children, d = 0 }) {
  const [ref, v] = useInView(0.15);
  return (
    <div ref={ref} style={{
      opacity: v ? 1 : 0,
      transform: v ? 'scale(1)' : 'scale(0.92)',
      transition: `opacity 0.9s cubic-bezier(0.22,1,0.36,1) ${d}s, transform 0.9s cubic-bezier(0.22,1,0.36,1) ${d}s`,
    }}>{children}</div>
  );
}

export function Tilt({ children, className, style }) {
  const ref = useRef(null);
  const [t, setT] = useState('perspective(1400px) rotateX(0) rotateY(0)');
  const move = useCallback(e => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setT(`perspective(1400px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg) scale(1.005)`);
  }, []);
  const leave = useCallback(() => setT('perspective(1400px) rotateX(0) rotateY(0) scale(1)'), []);
  return (
    <div ref={ref} className={className} style={{ ...style, transform: t, transition: 'transform 0.5s cubic-bezier(0.22,1,0.36,1)' }}
      onMouseMove={move} onMouseLeave={leave}>{children}</div>
  );
}

export function Wave({ from, to }) {
  return (
    <div className="wave" style={{ background: to }}>
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" fill={from}>
        <path d="M0,0 L0,68 C240,95 480,100 720,78 C960,56 1200,65 1440,72 L1440,0 Z" />
      </svg>
    </div>
  );
}

export function Counter({ end, suffix = '' }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const [go, setGo] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); obs.disconnect(); } }, { threshold: 0.4 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  useEffect(() => {
    if (!go) return;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / 1800, 1);
      setVal(Math.round((1 - Math.pow(1 - p, 3)) * end));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [go, end]);
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}
