'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { R, Wave } from '@/components/UI';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', org: '', interest: '', message: '' });
  const [sent, setSent] = useState(false);

  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="blob blob-a" /><div className="blob blob-b" /><div className="hero-refraction" /><div className="hero-dots" />
        <div className="ctn"><div className="ph-inner">
          <R><span className="eyebrow eyebrow-jade eyebrow-pill">Contact</span></R>
          <R d={0.08}><h1 className="ph-title">Start the conversation.</h1></R>
          <R d={0.14}><p className="ph-copy">Whether you are exploring training, need analysis support, want to discuss institutional workshops, or have a genomics challenge — we respond within 24 hours.</p></R>
        </div></div>
      </section>
      <Wave from="var(--t4)" to="var(--cream)" />

      <section className="sec sec-cream">
        <div className="ctn">
          <div className="contact-grid">
            <R>
              <div className="contact-info">
                <span className="eyebrow eyebrow-teal">Reach out</span>
                <h2 className="contact-t">Let us know how we can help.</h2>
                <p className="contact-p">We work with individual learners, research groups, clinical labs, diagnostic companies, and pharmaceutical R&D teams. Whatever your genomics challenge, we can help.</p>
                <div className="info-list">
                  {[
                    { l: 'Training', v: 'Individual enrollment, cohort-based programs, institutional workshops, custom curriculum' },
                    { l: 'Services', v: 'Bioinformatics analysis, pipeline development, consulting, clinical interpretation support' },
                    { l: 'Audience', v: 'Clinicians, researchers, bioinformaticians, PhD students, diagnostic lab staff, pharma scientists' },
                    { l: 'Domains', v: 'scRNA-seq, spatial transcriptomics, cancer genomics, WES/WGS, metagenomics, clinical interpretation' },
                    { l: 'Format', v: 'Live sessions, structured labs, project-based learning, small cohorts, mentorship' },
                    { l: 'Response', v: 'We reply within 24 hours. Exploratory calls are always free.' },
                  ].map((item, i) => (
                    <div key={i} className="info-item">
                      <div className="info-label">{item.l}</div>
                      <div className="info-val">{item.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </R>

            <R d={0.08}>
              <div className="form-box">
                {sent ? (
                  <div className="success-msg">
                    <h3>Message sent.</h3>
                    <p>Thanks for reaching out. You will hear back within 24 hours.</p>
                  </div>
                ) : (
                  <div className="form-grid">
                    <input className="form-input" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                    <input className="form-input" type="email" placeholder="Email address" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                    <input className="form-input" placeholder="Organization (optional)" value={form.org} onChange={e => setForm({ ...form, org: e.target.value })} />
                    <select className="form-input" value={form.interest} onChange={e => setForm({ ...form, interest: e.target.value })} style={{ color: form.interest ? 'var(--ink)' : 'var(--ink-30)' }}>
                      <option value="">What are you interested in?</option>
                      <option value="training">Training programs</option>
                      <option value="analysis">Bioinformatics analysis</option>
                      <option value="consulting">Consulting</option>
                      <option value="pipeline">Pipeline development</option>
                      <option value="workshop">Institutional workshop</option>
                      <option value="other">Something else</option>
                    </select>
                    <textarea className="form-input" placeholder="Tell us more about your needs..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                    <button className="btn btn-teal" style={{ width: '100%' }} onClick={() => { if (form.name.trim() && form.email.trim()) setSent(true); }}>
                      Send message →
                    </button>
                  </div>
                )}
              </div>
            </R>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
