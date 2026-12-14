import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Wave } from '@/components/UI';
import { NINE } from '@/data/exome';
import { RNASEQ_NINE } from '@/data/rnaseq';
import { RNASEQ_DRAFT } from '@/data/series-flags';

export const metadata = {
  title: 'Copy the code | Genomics Collective',
  description: 'The code behind each series, one part at a time: the block to copy, the number to check and the fault that check can catch. Run on public test data.',
};

/* A series is listed only when it is live. RNA-seq appears when RNASEQ_DRAFT is false. */
const SERIES = [
  {
    id: 'exome',
    href: '/code/exome',
    title: 'Exome from scratch',
    sub: 'Germline exome, from FASTQ to the limitations table of a report.',
    parts: NINE,
    live: true,
  },
  {
    id: 'rnaseq',
    href: '/code/rnaseq',
    title: 'RNA-seq from scratch',
    sub: 'Bulk RNA-seq, from FASTQ to a table of differential expression.',
    parts: RNASEQ_NINE,
    live: !RNASEQ_DRAFT,
  },
].filter((s) => s.live);

export default function CodeIndexPage() {
  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="blob blob-a" /><div className="blob blob-b" /><div className="hero-refraction" /><div className="hero-dots" />
        <div className="ctn"><div className="ph-inner">
          <span className="eyebrow eyebrow-jade eyebrow-pill">Copy the code</span>
          <h1 className="ph-title">The code, one part at a time</h1>
          <p className="ph-copy">Each series is a pipeline built in the open. Every part has a block to copy, the number to check after it and the fault that check can catch. Everything is run on public test data.</p>
        </div></div>
      </section>
      <Wave from="var(--t4)" to="var(--cream)" />

      <section className="sec sec-cream">
        <div className="ctn">
          <div className="code-index">
            {SERIES.map((s) => (
              <section key={s.id} className="track" id={`series-${s.id}`} aria-labelledby={`series-${s.id}-title`}>
                <div>
                  <div className="track-id">{s.parts.length} parts</div>
                  <h2 className="track-title" id={`series-${s.id}-title`}>{s.title}</h2>
                </div>
                <p className="track-sub">{s.sub}</p>
                <ul className="track-outcomes">{s.parts.map((p) => <li key={p.part}>{p.title}</li>)}</ul>
                <div><Link href={s.href} className="btn btn-teal btn-sm">Open the code →</Link></div>
              </section>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
