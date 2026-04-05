'use client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { R, Wave, Counter } from '@/components/UI';
import Link from 'next/link';

const PIPELINE = [
  { id: '01', t: 'Experimental design', p: 'Before any sequencing happens, we teach study design: sample size, power analysis, confounders, batch planning, and the questions that determine whether an experiment can answer what you need it to answer.' },
  { id: '02', t: 'Raw data QC', p: 'Quality control is not a checkbox. It is the first analytical decision you make. We teach what QC metrics actually mean, when to flag versus filter, and how upstream decisions propagate through every downstream step.' },
  { id: '03', t: 'Processing & alignment', p: 'Alignment, quantification, assembly — each chosen for the biological question, not by default. Understanding reference genome versions, mapping quality, and the limits of what your sequencing depth can support.' },
  { id: '04', t: 'Analysis & modeling', p: 'Statistical modeling, clustering, variant calling, community profiling. Methods chosen to match experimental design — not the method you learned first, but the method that answers the question correctly.' },
  { id: '05', t: 'Interpretation', p: 'Evidence weighting, clinical context, phenotype reasoning. This is where the training spends the most time — because this is where most errors happen and where most training stops too early.' },
  { id: '06', t: 'Reporting & communication', p: 'Writing conclusions a specialist would defend. Structuring uncertainty. Formatting results for clinicians, researchers, or regulatory review. The deliverable is not a figure — it is a decision.' },
];

const STATS = [
  { v: 10000, sfx: '+', t: 'Datasets processed', p: 'Clinical and research data spanning WGS, WES, scRNA-seq, spatial, bulk RNA, metagenomics, ATAC-seq, and methylation.' },
  { v: 50, sfx: '+', t: 'Institutions represented', p: 'Hospitals, research institutes, diagnostic labs, biotech companies, and pharmaceutical R&D groups across 12 countries.' },
  { v: 97, sfx: '%', t: 'Completion rate', p: 'Small cohorts, high accountability, structured milestones. Our learners finish what they start — and leave with portfolio-ready work.' },
  { v: 10, sfx: '', t: 'Core tracks', p: 'From single-cell to cancer genomics to pipeline engineering. Focused depth across the full spectrum of modern genomics.' },
];

const PRINCIPLES = [
  { icon: '◊', t: 'Real datasets — always', p: 'Every exercise uses de-identified clinical or research data: patient WGS trios, tumor-normal exomes, scRNA-seq from clinical biopsies, shotgun metagenomics from ICU samples. No simulated data. No toy examples. The same file formats, artifacts, batch effects, and quality issues you encounter in production.' },
  { icon: '→', t: 'Edge cases as curriculum', p: 'A mosaic variant at 3% VAF. A tumor with 12% purity. A metagenomics sample with 85% host contamination. A VUS in BRCA1 with one conflicting ClinVar submission. We deliberately surface the scenarios that cause real confusion — because that is where judgment develops.' },
  { icon: '✦', t: 'Terminal-first, reasoning-always', p: 'We teach in Bash, R, and Python from the first session. But every command is connected to the biological or clinical question it serves. You learn to run BWA-MEM2 — but more importantly, you learn when BWA-MEM2 is the wrong choice and why.' },
  { icon: '⬡', t: 'Reproducibility is structural', p: 'Nextflow workflows. Docker containers. Locked reference databases. Documented parameter choices. Git version control. If your analysis cannot be reproduced by a colleague next month, it is not an analysis — it is an anecdote.' },
  { icon: '◇', t: 'Cohort-based accountability', p: 'Small groups, not MOOCs. Live sessions with structured labs. Milestone deliverables that get reviewed. The format creates accountability — you cannot hide in a large lecture hall when there are eight people in the room.' },
  { icon: '△', t: 'Clinical context from day one', p: 'Even computational exercises include clinical vignettes. A variant call is not just a row in a VCF — it is a finding that might change a treatment plan, inform genetic counseling, or trigger cascade testing in a family.' },
];

export default function MethodPage() {
  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="blob blob-a" /><div className="blob blob-b" /><div className="hero-refraction" /><div className="hero-dots" />
        <div className="ctn"><div className="ph-inner">
          <R><span className="eyebrow eyebrow-jade eyebrow-pill">Method</span></R>
          <R d={0.08}><h1 className="ph-title">How we teach: <span className="jade">real data, real reasoning.</span></h1></R>
          <R d={0.14}><p className="ph-copy">Not a library of disconnected video lectures. A structured, cohort-based environment where you learn how genomic analysis works in practice — with all its ambiguity, edge cases, and clinical stakes.</p></R>
        </div></div>
      </section>
      <Wave from="var(--t4)" to="var(--cream)" />

      {/* Pipeline of learning */}
      <section className="sec sec-cream">
        <div className="ctn">
          <R><span className="eyebrow eyebrow-teal">The learning arc</span></R>
          <R d={0.06}><h2 className="h-section h-md" style={{ marginBottom: 12 }}>Every module follows this structure.</h2></R>
          <R d={0.1}><p style={{ fontSize: 16, color: 'var(--ink-55)', lineHeight: 1.85, maxWidth: 560, marginBottom: 40 }}>From experimental design through clinical reporting — not just the computational middle. Context before and after the pipeline is where most training fails.</p></R>

          <R d={0.12}>
            <div className="glass-light" style={{ padding: 'clamp(24px,3vw,36px)', marginBottom: 40 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
                {PIPELINE.map((s, i) => (
                  <div key={s.id} className="card-hover card-gradient-top" style={{ padding: '22px 18px', borderRadius: 'var(--r-lg)', background: 'var(--w85)', border: '1px solid var(--ink-06)', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--t2)', letterSpacing: '0.12em', marginBottom: 10 }}>{s.id}</div>
                    <h3 className="h-card" style={{ fontSize: 19, marginBottom: 8 }}>{s.t}</h3>
                    <p className="body-xs text-ink-55">{s.p}</p>
                  </div>
                ))}
              </div>
            </div>
          </R>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            {STATS.map((s, i) => (
              <R key={i} d={0.06 + i * 0.04}>
                <div className="glass-light card-hover" style={{ padding: '24px 20px' }}>
                  <div style={{ fontFamily: 'var(--display)', fontSize: 'clamp(32px,4vw,46px)', fontWeight: 700, color: 'var(--t2)', letterSpacing: '-0.04em', marginBottom: 6 }}><Counter end={s.v} suffix={s.sfx} /></div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{s.t}</div>
                  <p className="body-xs text-ink-55">{s.p}</p>
                </div>
              </R>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching principles */}
      <section className="sec sec-warm">
        <div className="ctn">
          <R><span className="eyebrow eyebrow-teal">Teaching principles</span></R>
          <R d={0.06}><h2 className="h-section h-md" style={{ maxWidth: 520, marginBottom: 48 }}>What makes the teaching <span className="text-teal">actually work.</span></h2></R>
          <div className="d-grid">
            {PRINCIPLES.map((d, i) => (
              <R key={i} d={0.05 + i * 0.04}>
                <div className="d-card card-hover card-gradient-top" style={{ height: '100%' }}>
                  <div className="d-icon">{d.icon}</div>
                  <h3 className="d-title">{d.t}</h3>
                  <p className="d-text">{d.p}</p>
                </div>
              </R>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-cream" style={{ paddingTop: 0, paddingBottom: 'clamp(60px, 8vw, 100px)' }}>
        <div className="ctn"><R>
          <div className="cta-card">
            <div className="blob" style={{ width: 300, height: 300, top: -50, right: -50, background: 'rgba(93,219,181,0.08)', filter: 'blur(60px)', position: 'absolute' }} />
            <div style={{ position: 'relative', zIndex: 2 }}><h2 className="cta-t">See the programs.</h2><p className="cta-p">Ten tracks. Real data. From single-cell to cancer genomics. Clinical reasoning built into every exercise.</p></div>
            <div className="cta-btns"><Link href="/programs" className="btn btn-w">Explore programs →</Link><Link href="/contact" className="btn btn-glass">Get in touch</Link></div>
          </div>
        </R></div>
      </section>
      <Footer />
    </>
  );
}
