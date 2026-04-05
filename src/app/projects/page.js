'use client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { R, Wave } from '@/components/UI';
import Link from 'next/link';

const CASES = [
  { type: 'scRNA-Seq · Immuno-Oncology', title: 'Tumor Microenvironment Atlas', desc: 'Single-cell analysis of NSCLC biopsies profiling 12 cell types across tumor, stroma, and immune compartments. T-cell exhaustion scoring, receptor-ligand interaction mapping with CellChat, and InferCNV-based malignant cell identification.', tags: ['Seurat v5', 'InferCNV', 'CellChat', 'CIBERSORTx'] },
  { type: 'Spatial · Colorectal Cancer', title: 'Spatial Immune Infiltration Mapping', desc: '10x Visium spatial transcriptomics of colorectal adenocarcinoma. Spot deconvolution revealing immune exclusion zones at the tumor-stroma boundary. Spatially variable genes associated with T-cell infiltration gradients.', tags: ['Squidpy', 'cell2location', 'SpatialDE', 'STdeconvolve'] },
  { type: 'Cancer Genomics · Somatic', title: 'Comprehensive Tumor Profiling', desc: 'Matched tumor-normal exome analysis identifying EGFR L858R with concurrent TP53 R175H. TMB quantification, MSI-H detection, COSMIC SBS4 smoking signature. Clonality estimation revealing two distinct subclones with differential drug sensitivity.', tags: ['Mutect2', 'FACETS', 'SigProfiler', 'PyClone-VI', 'OncoKB'] },
  { type: 'Metagenomics · Critical Care', title: 'ICU Resistome & Pathogen Profiling', desc: 'Shotgun metagenomics from ventilator-associated pneumonia patients. Pathogen identification in polymicrobial samples, AMR gene detection with clinical resistance phenotype prediction, and strain-level tracking across ICU transmission events.', tags: ['Kraken2', 'AMRFinderPlus', 'StrainPhlAn', 'CARD'] },
  { type: 'RNA-Seq · Rare Disease', title: 'Cryptic Splice Variant Detection', desc: 'RNA-seq from skeletal muscle biopsies of undiagnosed myopathy patients where WES was inconclusive. Identified a deep intronic variant creating a cryptic exon in DMD, confirmed by minigene splicing assay.', tags: ['STAR', 'rMATS', 'SpliceAI', 'FRASER', 'Leafcutter'] },
  { type: 'Germline · WGS Trio', title: 'Rare Disease Diagnostic Odyssey', desc: 'Proband-parent WGS trio for a child with developmental delay and dysmorphic features. De novo variant identification, compound heterozygosity detection, phenotype-driven prioritization identifying a pathogenic DYNC1H1 variant.', tags: ['BWA-MEM2', 'DeepVariant', 'slivar', 'Exomiser'] },
  { type: 'CNV/SV · Prenatal', title: 'Complex Structural Rearrangement', desc: 'WGS-based detection of a complex chromosomal rearrangement involving a cryptic unbalanced translocation not visible on microarray. Breakpoint characterization revealing disruption of a known neurodevelopmental gene.', tags: ['Manta', 'DELLY', 'GRIDSS', 'AnnotSV'] },
  { type: 'Multi-Omics · Fibrosis', title: 'Epigenome-Transcriptome Integration', desc: 'Matched ATAC-seq and RNA-seq from pulmonary fibrosis tissue. Identification of differentially accessible enhancer regions driving myofibroblast gene programs. Regulatory network reconstruction linking TF binding to expression changes.', tags: ['MACS2', 'chromVAR', 'MOFA+', 'ArchR'] },
  { type: 'Pharmacogenomics · Clinical', title: 'PGx-Guided Dosing Panel', desc: 'Star allele calling from WGS data for CYP2D6, CYP2C19, and DPYD. Clinical decision support report integrating CPIC guidelines with patient-specific diplotype interpretation and drug interaction assessment.', tags: ['Stargazer', 'PharmCAT', 'CPIC', 'PharmGKB'] },
];

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="blob blob-a" /><div className="blob blob-b" /><div className="hero-refraction" /><div className="hero-dots" />
        <div className="ctn"><div className="ph-inner">
          <R><span className="eyebrow eyebrow-jade eyebrow-pill">Projects</span></R>
          <R d={0.08}><h1 className="ph-title">Case studies, <span className="jade">not hypotheticals.</span></h1></R>
          <R d={0.14}><p className="ph-copy">Real scenarios across single-cell, spatial, cancer genomics, metagenomics, rare disease, and multi-omics. These are the kinds of problems the platform is designed around.</p></R>
        </div></div>
      </section>
      <Wave from="var(--t4)" to="var(--cream)" />

      {/* Build Your Own Project */}
      <section className="sec sec-warm">
        <div className="ctn"><R>
          <div className="glass-light" style={{ padding: 'clamp(32px,4vw,48px)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(28px,4vw,48px)', alignItems: 'start' }}>
            <div>
              <span className="eyebrow eyebrow-teal">Portfolio-driven learning</span>
              <h2 className="h-section h-md" style={{ marginBottom: 16 }}>Build your own project.</h2>
              <p className="body-md text-ink-55" style={{ marginBottom: 16 }}>The most effective learning happens when you work on something you care about. We guide and co-develop your project — from question formulation through analysis design to a portfolio-ready, reproducible deliverable.</p>
              <p className="body-sm text-ink-40" style={{ marginBottom: 28 }}>Whether it is a clinical dataset from your hospital, a research question from your lab, or a bioinformatics challenge you have been thinking about — we help you build it properly, with production-grade workflows and defensible interpretation.</p>
              <Link href="/contact" className="btn btn-teal btn-sm">Discuss your project →</Link>
            </div>
            <div style={{ display: 'grid', gap: 12 }}>
              {[
                { t: 'Bring your own data', p: 'We design the analysis around your research question — not a pre-packaged tutorial. Your data, your question, our structured methodology.' },
                { t: 'Co-development model', p: 'Work alongside an experienced genomicist who challenges your reasoning, catches your blind spots, and pushes your analysis beyond surface-level results.' },
                { t: 'Portfolio-ready output', p: 'Leave with a documented, containerized, reproducible analysis you can present to supervisors, thesis committees, hiring managers, or funding agencies.' },
                { t: 'Publication-grade quality', p: 'Figures, methods sections, supplementary materials — all structured to the standard expected by top-tier journals in genomics and bioinformatics.' },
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

      {/* Case studies */}
      <section className="sec sec-cream">
        <div className="ctn">
          <R><span className="eyebrow eyebrow-teal">Example case studies</span></R>
          <R d={0.06}><h2 className="h-section h-md" style={{ marginBottom: 12 }}>Representative problems learners work through.</h2></R>
          <R d={0.1}><p style={{ fontSize: 16, color: 'var(--ink-55)', lineHeight: 1.85, maxWidth: 580, marginBottom: 48 }}>Each case study is based on real clinical or research scenarios. Learners work through the full analytical arc — from raw data to defensible interpretation — with all the ambiguity intact.</p></R>
          <div className="proj-grid">
            {CASES.map((p, i) => (
              <R key={i} d={0.04 + i * 0.03}>
                <div className="proj-card card-hover" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <span className="proj-type">{p.type}</span>
                  <h3 className="proj-t">{p.title}</h3>
                  <p className="proj-p" style={{ flex: 1 }}>{p.desc}</p>
                  <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>{p.tags.map(t => <span key={t} className="chip chip-light">{t}</span>)}</div>
                </div>
              </R>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
