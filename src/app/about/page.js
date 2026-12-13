'use client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { R, Wave } from '@/components/UI';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="blob blob-a" /><div className="blob blob-b" /><div className="hero-refraction" /><div className="hero-dots" />
        <div className="ctn"><div className="ph-inner">
          <R><span className="eyebrow eyebrow-jade eyebrow-pill">About</span></R>
          <R d={0.08}><h1 className="ph-title">Genomics training today <span className="jade">is broken.</span></h1></R>
          <R d={0.14}><p className="ph-copy">Most programs teach tools in isolation. We built this platform because the gap between sequencing capacity and interpretation expertise is widening — and the consequences for patients and research are real.</p></R>
        </div></div>
      </section>
      <Wave from="var(--t4)" to="var(--cream)" />

      {/* Interpretation gap */}
      <section className="sec sec-cream">
        <div className="ctn">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px,5vw,64px)', alignItems: 'start' }}>
            <div>
              <R><span className="eyebrow eyebrow-teal">The problem</span></R>
              <R d={0.06}><h2 className="h-section h-md">The interpretation gap is widening.</h2></R>
              <R d={0.1}><p className="body-lg text-ink-55" style={{ marginBottom: 18 }}>Clinical genomics is not about running GATK or counting reads. It is about understanding what a variant means for a patient, whether an expression pattern reflects biology or batch effect, when a copy number change is pathogenic versus benign, and how to communicate uncertainty without eroding trust.</p></R>
              <R d={0.14}><p className="body-md text-ink-40" style={{ marginBottom: 18 }}>Sequencing has outpaced interpretation. A lab can now produce whole genome data quickly and cheaply. But the people analyzing that data — the bioinformaticians, the clinical scientists, the researchers — often learned their skills from fragmented YouTube tutorials, outdated textbooks, or tool-specific workshops that never connected the computational output to clinical meaning.</p></R>
              <R d={0.18}><p className="body-md text-ink-40">We built every module around this gap. Not to teach more tools, but to develop the judgment that separates competent analysis from dangerous overconfidence. Every dataset has edge cases. Every pipeline has failure modes. Every result has uncertainty. We teach people to navigate all three.</p></R>
            </div>
            <div>
              <R d={0.08}>
                <div className="glass-light" style={{ padding: 30 }}>
                  {[
                    { t: 'From data to reasoning', p: 'Understanding what a VCF, count matrix, metagenomics profile, or spatial gene map actually tells you — and critically, what it hides. Every data type has systematic biases. We teach them.' },
                    { t: 'From reasoning to decisions', p: 'A pathogenic variant in a gene that does not match the patient phenotype is not actionable. An overexpressed gene without pathway context is a number, not a finding. Clinical genomics demands reasoning frameworks, not just statistical cutoffs.' },
                    { t: 'From decisions to communication', p: 'A variant report that a clinician cannot understand has failed its purpose. A research finding that cannot be reproduced is not a finding. We teach the discipline of clear, defensible, uncertainty-aware communication.' },
                    { t: 'From communication to impact', p: 'The goal is not a beautiful pipeline or an impressive figure. The goal is a patient who receives the right treatment, a researcher who asks a sharper question, a lab that catches an error before it reaches the clinic.' },
                  ].map((item, i) => (
                    <div key={i} style={{ paddingBottom: i < 3 ? 22 : 0, marginBottom: i < 3 ? 22 : 0, borderBottom: i < 3 ? '1px solid var(--ink-06)' : 'none' }}>
                      <h4 className="h-card" style={{ fontSize: 19, marginBottom: 6 }}>{item.t}</h4>
                      <p className="body-xs text-ink-55">{item.p}</p>
                    </div>
                  ))}
                </div>
              </R>
            </div>
          </div>
        </div>
      </section>

      {/* What learners understand */}
      <section className="sec sec-warm">
        <div className="ctn">
          <R><span className="eyebrow eyebrow-teal">What the teaching aims for</span></R>
          <R d={0.06}><h2 className="h-section h-md" style={{ maxWidth: 560 }}>Not tool usage — <span className="text-teal">analytical competence.</span></h2></R>
          <R d={0.1}><p style={{ fontSize: 16, color: 'var(--ink-55)', lineHeight: 1.85, maxWidth: 560, marginBottom: 48 }}>The aim is not only to run commands. It is to understand the biology, statistics, and clinical context that decide whether a genomic analysis produces insight or noise.</p></R>
          <div className="d-grid">
            {[
              { icon: '◊', t: 'How sequencing errors propagate', p: 'From polymerase mistakes during library prep through alignment artifacts to variant calling false positives. Understanding the error model at each step is the foundation of quality analysis.' },
              { icon: '→', t: 'When to trust a result', p: 'Quality metrics, batch effects, confounders, and the difference between a finding and a reproducible finding. The most important skill in genomics is knowing when your data is lying to you.' },
              { icon: '✦', t: 'How to communicate uncertainty', p: 'Genomic results are probabilistic. A VUS is not "unknown" — it is a specific level of evidence. Learners practice framing uncertainty for clinicians, researchers, patients, and ethics boards.' },
              { icon: '⬡', t: 'Where biology meets computation', p: 'A differentially expressed gene is a statistical observation. A dysregulated pathway with functional consequences is a biological finding. The gap between them requires biological knowledge, not just R scripts.' },
              { icon: '◇', t: 'How different data types connect', p: 'A germline variant explains the predisposition. A somatic mutation explains the tumor. An expression change explains the mechanism. A spatial pattern explains the microenvironment. Integration is where insight lives.' },
              { icon: '△', t: 'What makes a report defensible', p: 'Clinical reports are medico-legal documents. Research conclusions face peer review. Both require evidence chains, appropriate caveats, and the intellectual honesty to say "this analysis cannot answer that question."' },
            ].map((c, i) => (
              <R key={i} d={0.06 + i * 0.04}>
                <div className="d-card card-hover card-gradient-top" style={{ height: '100%' }}>
                  <div className="d-icon">{c.icon}</div>
                  <h4 className="d-title">{c.t}</h4>
                  <p className="d-text">{c.p}</p>
                </div>
              </R>
            ))}
          </div>
        </div>
      </section>

      {/* Why the name */}
      <section className="sec sec-cream" id="name">
        <div className="ctn">
          <div style={{ maxWidth: 640 }}>
            <R><h2 className="h-section h-md">Why the name</h2></R>
            <R d={0.06}><p className="body-lg text-ink-55">Genomics Collective takes its name from the hive: many people, each doing one careful piece of work, building something no one could alone. It starts with training and is open to shared research.</p></R>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec sec-cream" style={{ paddingTop: 0, paddingBottom: 'clamp(60px, 8vw, 100px)' }}>
        <div className="ctn"><R>
          <div className="cta-card">
            <div className="blob" style={{ width: 300, height: 300, top: -50, right: -50, background: 'rgba(93,219,181,0.08)', filter: 'blur(60px)', position: 'absolute' }} />
            <div style={{ position: 'relative', zIndex: 2 }}><h2 className="cta-t">See our approach in detail.</h2><p className="cta-p">Every course is designed around public test data, clinical reasoning, and the judgment that only develops through practice with ambiguity.</p></div>
            <div className="cta-btns"><Link href="/contact" className="btn btn-w">Join the waitlist →</Link><Link href="/method" className="btn btn-glass">Our method</Link></div>
          </div>
        </R></div>
      </section>
      <Footer />
    </>
  );
}
