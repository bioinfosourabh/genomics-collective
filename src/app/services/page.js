'use client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { R, Wave } from '@/components/UI';
import Link from 'next/link';

const SVCS = [
  { icon: '⬡', t: 'Bioinformatics Analysis', p: 'End-to-end genomic data analysis for research groups, clinical labs, and biotech companies. From experimental design consultation through statistical analysis to publication-ready results and clinical reports.',
    items: ['Single-cell and spatial transcriptomics analysis', 'Bulk RNA-seq: differential expression, splicing, fusions', 'WES/WGS: germline and somatic variant calling', 'Cancer genomics: TMB, signatures, clonality, actionability', 'Metagenomics: community profiling, AMR, virome', 'Multi-omics integration: ATAC-seq, methylation, proteomics'] },
  { icon: '◈', t: 'Genomics Consulting', p: 'Strategic guidance for institutions building or scaling their genomics and bioinformatics capabilities. We help you choose the right technologies, design robust studies, build teams, and avoid the costly mistakes that come from learning by trial and error.',
    items: ['Study design, power analysis, and experimental planning', 'Sequencing platform and assay type selection', 'Quality assessment and audit of existing pipelines', 'Bioinformatics team structure and hiring guidance', 'Regulatory framework navigation (CAP/CLIA/ISO 15189)', 'Vendor evaluation and technology benchmarking'] },
  { icon: '△', t: 'Pipeline Development', p: 'Production-grade bioinformatics pipelines built with reproducibility, scalability, clinical compliance, and long-term maintainability. Not scripts — engineered workflows.',
    items: ['Nextflow DSL2 and Snakemake workflow development', 'Containerized pipelines with Docker/Singularity', 'Cloud deployment: AWS Batch, GCP Life Sciences, Azure', 'nf-core compatible module development', 'Validation against truth sets (GIAB, SEQC)', 'CI/CD integration with automated testing'] },
  { icon: '◇', t: 'Clinical Interpretation Support', p: 'Expert support for variant classification, report review, clinical genomics quality assurance, and the development of interpretation frameworks tailored to your lab context and patient population.',
    items: ['ACMG/AMP germline variant classification review', 'AMP/ASCO/CAP somatic interpretation and actionability', 'Gene panel design, validation, and clinical utility assessment', 'Clinical report template development and standardization', 'Pharmacogenomics interpretation and CPIC integration', 'MDT preparation and case discussion support'] },
  { icon: '⬢', t: 'Training & Workshops', p: 'Customized institutional training programs for hospitals, research institutes, diagnostic labs, and pharmaceutical R&D groups. Tailored to your team level, data types, and clinical or research context.',
    items: ['On-site and virtual workshop delivery', 'Custom curriculum design for your team and data', 'Hands-on labs using your institution\'s datasets', 'Train-the-trainer programs for sustainable knowledge transfer', 'Assessment and certification frameworks', 'Ongoing mentorship and office hours'] },
  { icon: '⬣', t: 'Data Infrastructure', p: 'Design and implementation of genomics data infrastructure — from storage architecture to compute environments to data governance frameworks that satisfy both scientific and regulatory requirements.',
    items: ['Genomics data lake architecture (S3, GCS, Azure Blob)', 'Compute environment setup: HPC, cloud, hybrid', 'Data governance and access control frameworks', 'FAIR data principles implementation', 'Metadata management and sample tracking systems', 'Cost optimization for cloud genomics workloads'] },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="blob blob-a" /><div className="blob blob-b" /><div className="hero-refraction" /><div className="hero-dots" />
        <div className="ctn"><div className="ph-inner">
          <R><span className="eyebrow eyebrow-jade eyebrow-pill">Services</span></R>
          <R d={0.08}><h1 className="ph-title">Analysis, consulting, and <span className="jade">pipeline engineering.</span></h1></R>
          <R d={0.14}><p className="ph-copy">Beyond training — hands-on bioinformatics services for research groups, clinical labs, diagnostic companies, and pharma R&D. The same rigor we bring to education, applied to your genomics challenges.</p></R>
        </div></div>
      </section>
      <Wave from="var(--t4)" to="var(--cream)" />

      <section className="sec sec-cream">
        <div className="ctn">
          <R><span className="eyebrow eyebrow-teal">What we offer</span></R>
          <R d={0.06}><h2 className="h-section h-md" style={{ marginBottom: 48 }}>End-to-end genomics support.</h2></R>
          <div className="svc-grid">
            {SVCS.map((s, i) => (
              <R key={i} d={0.05 + i * 0.04}>
                <div className="svc-card card-hover card-gradient-top" style={{ height: '100%' }}>
                  <div className="svc-icon">{s.icon}</div>
                  <h3 className="svc-t">{s.t}</h3>
                  <p className="svc-p">{s.p}</p>
                  <ul className="svc-list">{s.items.map(item => <li key={item}>{item}</li>)}</ul>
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
            <div style={{ position: 'relative', zIndex: 2 }}><h2 className="cta-t">Need genomics support?</h2><p className="cta-p">Whether it is a one-time analysis, an ongoing partnership, or building your lab from scratch — we bring production-grade rigor to every engagement.</p></div>
            <div className="cta-btns"><Link href="/contact" className="btn btn-w">Get in touch →</Link><Link href="/projects" className="btn btn-glass">See our work</Link></div>
          </div>
        </R></div>
      </section>
      <Footer />
    </>
  );
}
