'use client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { R, Wave } from '@/components/UI';
import Link from 'next/link';

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="blob blob-a" /><div className="blob blob-b" /><div className="hero-refraction" /><div className="hero-dots" />
        <div className="ctn"><div className="ph-inner">
          <R><span className="eyebrow eyebrow-jade eyebrow-pill">Projects</span></R>
          <R d={0.08}><h1 className="ph-title">One project: <span className="jade">a working exome pipeline.</span></h1></R>
          <R d={0.14}><p className="ph-copy">The first course is built around a single project. You take public test reads from FASTQ to a report, and keep the pipeline in your own GitHub repository.</p></R>
        </div></div>
      </section>
      <Wave from="var(--t4)" to="var(--cream)" />

      {/* The course project */}
      <section className="sec sec-cream">
        <div className="ctn"><R>
          <div className="glass-light" style={{ padding: 'clamp(32px,4vw,48px)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(28px,4vw,48px)', alignItems: 'start' }}>
            <div>
              <span className="eyebrow eyebrow-teal">The course project</span>
              <h2 className="h-section h-md" style={{ marginBottom: 16 }}>Build it stage by stage.</h2>
              <p className="body-md text-ink-55" style={{ marginBottom: 16 }}>The project is a germline exome pipeline, built one stage at a time: read checks, QC, alignment, duplicate marking, coverage, variant calling, annotation, filtering, and the limitations table of the report.</p>
              <p className="body-sm text-ink-40" style={{ marginBottom: 28 }}>Everything runs on public test data: nf-core test datasets now, Genome in a Bottle samples planned. No patient data, and none of your own data is needed.</p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}><Link href="/contact" className="btn btn-teal btn-sm">Join the waitlist →</Link><Link href="/code/exome" className="btn btn-outline btn-sm">Copy the code</Link></div>
            </div>
            <div style={{ display: 'grid', gap: 12 }}>
              {[
                { t: 'Public data only', p: 'nf-core test datasets now; Genome in a Bottle samples are planned, because a published truth set lets you measure your pipeline instead of trusting it.' },
                { t: 'One check per stage', p: 'Each stage ends with one number to check and the usual way it goes wrong, so you know whether to go on or go back.' },
                { t: 'Reproducible by design', p: 'Pinned tool versions, recorded parameters, version control. A colleague should be able to rerun what you ran.' },
                { t: 'Yours to keep', p: 'The pipeline lives in your own GitHub repository, with the commands and the checks you ran.' },
              ].map((c, i) => (
                <div key={i} className="glass-light card-hover" style={{ padding: 20 }}>
                  <h4 className="h-card" style={{ fontSize: 17, marginBottom: 5 }}>{c.t}</h4>
                  <p className="body-xs text-ink-55">{c.p}</p>
                </div>
              ))}
            </div>
          </div>
        </R></div>
      </section>
      <Footer />
    </>
  );
}
