'use client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { R, Wave } from '@/components/UI';
import Link from 'next/link';
import { NINE } from '@/data/exome';

const FIRST_TOOLS = ['fastp', 'mosdepth', 'Ensembl VEP'];

const TRACKS = [
  { id: '01', title: 'Single-Cell RNA-Seq', lvl: 'Advanced',
    desc: 'End-to-end scRNA-seq analysis from raw 10x Chromium output to publication-ready biological insights. Covers droplet-based and plate-based protocols, ambient RNA correction, doublet detection, normalization strategies, dimensionality reduction, graph-based clustering, differential expression across conditions, trajectory inference with Monocle3 and RNA velocity, and systematic cell-type annotation using reference-based and marker-based approaches.',
    outcomes: ['QC strategies: ambient RNA (SoupX/CellBender), doublets (Scrublet/DoubletFinder), mitochondrial filtering', 'Resolution optimization and cluster validation beyond silhouette scores', 'Trajectory analysis: pseudotime, RNA velocity, CytoTRACE for stemness', 'Integration across batches and modalities: Harmony, scVI, LIGER', 'Biological interpretation: gene set enrichment, regulon analysis with SCENIC'],
    tools: ['Seurat v5', 'Scanpy', 'CellRanger', 'scVI', 'Harmony', 'Monocle3', 'SCENIC', 'CellChat'] },

  { id: '02', title: 'Spatial Transcriptomics', lvl: 'Expert',
    desc: 'Spatial gene expression analysis from 10x Visium, MERFISH, and Slide-seq platforms. Tissue-aware clustering, spatial variable gene detection, cell-type deconvolution of spots, niche identification, and integration with paired scRNA-seq for enhanced resolution. Includes histological image analysis and spatial statistics.',
    outcomes: ['Platform selection: Visium vs MERFISH vs Slide-seq trade-offs', 'Spot deconvolution: RCTD, cell2location, STdeconvolve', 'Spatial variable gene detection: SpatialDE, SPARK, Moran\'s I', 'Niche identification and cell-cell communication in spatial context', 'Integration of spatial data with single-cell references'],
    tools: ['Seurat v5 (spatial)', 'Squidpy', 'cell2location', 'STdeconvolve', 'SpatialDE', 'stLearn'] },

  { id: '03', title: 'Bulk RNA-Seq & Transcriptomics', lvl: 'Advanced',
    desc: 'Comprehensive bulk RNA-seq from experimental design through statistical analysis to biological interpretation. Covers library preparation considerations, alignment vs pseudo-alignment trade-offs, count normalization, batch effect correction, differential expression with proper statistical modeling, gene set enrichment, splice variant detection, gene fusion calling, and deconvolution of bulk samples using single-cell references.',
    outcomes: ['STAR vs Salmon vs kallisto: when alignment vs pseudo-alignment matters', 'Choosing between DESeq2, edgeR, and limma-voom based on experimental design', 'Batch correction: ComBat-seq, RUVSeq, SVA — and when each fails', 'Pathway analysis beyond gene lists: GSEA, fgsea, enrichment pitfalls', 'Detecting alternative splicing events: rMATS, SUPPA2, Leafcutter'],
    tools: ['STAR', 'Salmon', 'DESeq2', 'edgeR', 'fgsea', 'rMATS', 'MuSiC', 'CIBERSORTx'] },

  { id: '04', title: 'Cancer Genomics & Somatic Analysis', lvl: 'Expert',
    desc: 'Comprehensive cancer genomics covering tumor-normal paired analysis, somatic SNV/indel calling, copy number analysis from sequencing data, structural variant detection, mutational signature analysis, tumor mutational burden, microsatellite instability, clonality and tumor evolution, circulating tumor DNA analysis, and actionable target identification for precision oncology.',
    outcomes: ['Tumor-normal variant calling: Mutect2, Strelka2, VarScan2 — and ensemble strategies', 'Copy number from sequencing: CNVkit, FACETS, Sequenza with purity/ploidy estimation', 'Mutational signatures: SigProfiler, deconstructSigs, COSMIC v3.4 interpretation', 'Clonality and tumor evolution: PyClone-VI, ABSOLUTE, phylogenetic reconstruction', 'ctDNA analysis: fragment size, error-suppressed variant calling, MRD detection', 'Actionability: OncoKB, CIViC, ESCAT evidence levels, therapy matching'],
    tools: ['Mutect2', 'Strelka2', 'CNVkit', 'FACETS', 'SigProfiler', 'PyClone-VI', 'OncoKB', 'CIViC'] },

  { id: '05', title: 'WGS & Germline Analysis', lvl: 'Advanced',
    desc: 'Whole genome sequencing analysis for constitutional variant detection, beyond the first course. Covers alignment optimization, germline SNV/indel calling with GATK best practices and DeepVariant, structural variant detection with long-read and short-read approaches, copy number variant analysis, trio analysis for de novo mutation detection, runs of homozygosity, and variant prioritization for rare disease diagnostics.',
    outcomes: ['GATK HaplotypeCaller vs DeepVariant vs Octopus: accuracy vs speed trade-offs', 'Structural variant calling: Manta, DELLY, GRIDSS — and consensus approaches', 'CNV from WGS: Canvas, GATK gCNV, ExomeDepth for exome data', 'Trio analysis: de novo detection, compound heterozygosity, phase inference', 'Phenotype-driven prioritization: Exomiser, AMELIE, HPO-based filtering', 'Quality metrics: coverage, contamination, relatedness, ancestry estimation'],
    tools: ['BWA-MEM2', 'GATK', 'DeepVariant', 'Manta', 'DELLY', 'Exomiser', 'slivar', 'ANNOVAR'] },

  { id: '06', title: 'Copy Number & Structural Variation', lvl: 'Specialist',
    desc: 'Focused track on detecting and interpreting copy number variants and structural rearrangements from short-read and long-read sequencing data. Covers array CGH vs sequencing approaches, read-depth and split-read methods, breakpoint resolution, complex rearrangement analysis including chromothripsis and chromoplexy, and clinical interpretation of CNVs using dosage sensitivity frameworks.',
    outcomes: ['Read-depth vs split-read vs assembly-based SV detection', 'CNV interpretation: ClinGen dosage sensitivity, benign CNV databases', 'Complex rearrangements: chromothripsis detection, breakage-fusion-bridge cycles', 'Long-read SV calling: Sniffles2, SVIM, cuteSV', 'Clinical reporting of CNVs and SVs in diagnostic contexts'],
    tools: ['CNVkit', 'GATK gCNV', 'Manta', 'Sniffles2', 'SVIM', 'AnnotSV', 'ClassifyCNV'] },

  { id: '07', title: 'Metagenomics & Microbiome', lvl: 'Advanced',
    desc: 'Clinical and environmental metagenomics covering both amplicon (16S/ITS) and shotgun approaches. Taxonomic profiling, functional annotation, antimicrobial resistance gene detection, strain-level analysis, virome characterization, compositional data analysis, clinical microbiome interpretation, and the statistical frameworks needed to avoid the many pitfalls of microbiome research.',
    outcomes: ['16S vs ITS vs shotgun: when each approach is appropriate and when it fails', 'Taxonomic profiling: Kraken2, MetaPhlAn4, mOTUs3 — sensitivity vs specificity', 'Functional annotation: HUMAnN3, eggNOG-mapper, pathway abundance', 'AMR detection: AMRFinderPlus, CARD, ResFinder — clinical interpretation', 'Compositional data analysis: why standard statistics fail for microbiome data', 'Strain-level analysis: StrainPhlAn, inStrain, population structure'],
    tools: ['Kraken2', 'MetaPhlAn4', 'HUMAnN3', 'QIIME2', 'AMRFinderPlus', 'StrainPhlAn', 'ALDEx2', 'ANCOM-BC'] },

  { id: '08', title: 'Clinical Variant Interpretation', lvl: 'Specialist',
    desc: 'Deep dive into variant classification frameworks for both germline and somatic contexts. ACMG/AMP criteria application with real-world complexity, evidence curation from databases and literature, phenotype-genotype correlation, pharmacogenomics, incidental findings management, VUS re-classification strategies, and writing clinically meaningful genomics reports that survive MDT review.',
    outcomes: ['ACMG/AMP criteria: applying PS/PM/PP/BS/BP codes with appropriate strength levels', 'ClinVar, ClinGen, gnomAD: interpreting population frequency and functional evidence', 'Somatic interpretation: AMP/ASCO/CAP guidelines, OncoKB evidence levels', 'VUS management: when to report, when to re-classify, family segregation studies', 'Pharmacogenomics: CPIC guidelines, star allele calling, clinical decision support', 'Report writing: structure, language, uncertainty communication, actionable recommendations'],
    tools: ['Franklin', 'VarSome', 'ClinVar', 'ClinGen', 'OMIM', 'PharmGKB', 'InterVar', 'CharGer'] },

  { id: '09', title: 'Multi-Omics Integration', lvl: 'Expert',
    desc: 'Connecting genomics, transcriptomics, epigenomics, and proteomics data layers into coherent biological narratives. Covers ATAC-seq for chromatin accessibility, DNA methylation analysis (WGBS/RRBS), multi-omics factor analysis, network-based integration, and the emerging field of multi-modal single-cell analysis with CITE-seq, SHARE-seq, and 10x Multiome.',
    outcomes: ['ATAC-seq: peak calling, differential accessibility, footprinting, chromVAR', 'DNA methylation: bisulfite alignment, DMR detection, methylation age', 'Multi-modal single-cell: CITE-seq, 10x Multiome, weighted nearest neighbor', 'Factor analysis: MOFA+, integrative NMF, canonical correlation analysis', 'Network integration: WGCNA, regulatory network inference, GRN reconstruction'],
    tools: ['MACS2', 'chromVAR', 'Bismark', 'MOFA+', 'Signac', 'ArchR', 'WGCNA', 'WNN (Seurat)'] },

  { id: '10', title: 'Pipeline Engineering & Deployment', lvl: 'Advanced',
    desc: 'Production-grade bioinformatics workflow development. Nextflow and Snakemake workflow design, containerization with Docker and Singularity, cloud deployment on AWS/GCP, testing strategies, CI/CD for bioinformatics, regulatory compliance considerations (CAP/CLIA/ISO 15189), and validating workflows against truth sets.',
    outcomes: ['Nextflow DSL2: modules, subworkflows, config profiles, resource management', 'Containerization: Docker, Singularity, BioContainers, multi-stage builds', 'Cloud deployment: AWS Batch, Google Life Sciences, Tower integration', 'Testing: unit tests for processes, integration tests, truth set validation', 'Regulatory: CAP/CLIA requirements for clinical bioinformatics pipelines', 'Documentation: README standards, parameter documentation, versioning strategies'],
    tools: ['Nextflow', 'Snakemake', 'Docker', 'Singularity', 'AWS Batch', 'nf-core', 'GitHub Actions', 'MultiQC'] },
];

export default function ProgramsPage() {
  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="blob blob-a" /><div className="blob blob-b" />
        <div className="hero-refraction" /><div className="hero-dots" />
        <div className="ctn"><div className="ph-inner">
          <R><span className="eyebrow eyebrow-jade eyebrow-pill">Programs</span></R>
          <R d={0.08}><h1 className="ph-title">One course first. <span className="jade">The rest are planned.</span></h1></R>
          <R d={0.14}><p className="ph-copy">The first course takes a germline exome from FASTQ to clinical report. The other tracks on this page are planned and have no dates yet.</p></R>
        </div></div>
      </section>
      <Wave from="var(--t4)" to="var(--cream)" />

      <section className="sec sec-cream">
        <div className="ctn">
          <R><span className="eyebrow eyebrow-teal">First course</span></R>
          <R d={0.06}><h2 className="h-section" style={{ fontSize: 'clamp(28px, 3.5vw, 42px)', marginBottom: 12 }}>Germline exome, FASTQ to clinical report.</h2></R>
          <R d={0.1}><p style={{ fontSize: 16, color: 'var(--ink-55)', lineHeight: 1.85, maxWidth: 580, marginBottom: 32 }}>A live, practitioner-taught course in nine stages. It is not open yet. Join the waitlist to hear when it is.</p></R>

          <R d={0.12}>
            <div className="track card-gradient-top" style={{ marginBottom: 'clamp(56px, 7vw, 88px)' }}>
              <div><div className="track-id">First course</div><h3 className="track-title">Germline Exome</h3></div>
              <div className="track-meta">
                <span className="chip chip-teal">First course</span>
                <span className="chip chip-light">Not open yet</span>
              </div>
              <p className="track-sub">Nine stages take raw reads to the limitations table of a report. Each stage has one command to run, one number to check and one usual way it goes wrong. Teaching uses public test data only: nf-core test datasets now, Genome in a Bottle samples planned. No patient data.</p>
              <div className="track-build">
                <div className="track-build-l">What you build:</div>
                <div className="track-build-v">A working germline exome pipeline in your own GitHub repository, run on public test data.</div>
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--t2)', marginBottom: 8, fontFamily: 'var(--mono)', letterSpacing: '0.06em' }}>The nine stages</div>
                <ul className="track-outcomes">{NINE.map(p => <li key={p.part}>{p.title}</li>)}</ul>
              </div>
              <div className="track-tools">{FIRST_TOOLS.map(tool => <span key={tool} className="chip chip-light">{tool}</span>)}</div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link href="/contact" className="btn btn-teal btn-sm">Join the waitlist →</Link>
                <Link href="/code/exome" className="btn btn-outline btn-sm">Copy the code</Link>
              </div>
            </div>
          </R>

          <R><span className="eyebrow eyebrow-teal">Planned tracks</span></R>
          <R d={0.06}><h2 className="h-section" style={{ fontSize: 'clamp(28px, 3.5vw, 42px)', marginBottom: 12 }}>What comes after.</h2></R>
          <R d={0.1}><p style={{ fontSize: 16, color: 'var(--ink-55)', lineHeight: 1.85, maxWidth: 580, marginBottom: 48 }}>These tracks are planned. They have no dates yet and the outlines may change. Teaching will use public datasets, not patient data.</p></R>

          <div className="track-grid">
            {TRACKS.map((t, i) => (
              <R key={t.id} d={0.04 + i * 0.03}>
                <div className="track card-hover card-gradient-top" style={{ height: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                    <div><div className="track-id">{t.id}</div><h3 className="track-title">{t.title}</h3></div>
                  </div>
                  <div className="track-meta">
                    <span className="chip chip-light">Planned</span>
                    <span className="chip chip-teal">{t.lvl}</span>
                  </div>
                  <p className="track-sub">{t.desc}</p>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--t2)', marginBottom: 8, fontFamily: 'var(--mono)', letterSpacing: '0.06em' }}>Planned outline</div>
                    <ul className="track-outcomes">{t.outcomes.map(o => <li key={o}>{o}</li>)}</ul>
                  </div>
                  <div className="track-tools">{t.tools.map(tool => <span key={tool} className="chip chip-light">{tool}</span>)}</div>
                </div>
              </R>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-cream" style={{ paddingTop: 0 }}>
        <div className="ctn"><R>
          <div className="cta-card">
            <div className="blob" style={{ width: 320, height: 320, top: -60, right: -60, background: 'rgba(93,219,181,0.08)', filter: 'blur(70px)', position: 'absolute' }} />
            <div style={{ position: 'relative', zIndex: 2 }}>
              <h2 className="cta-t">Join the waitlist.</h2>
              <p className="cta-p">The first course is not open yet. Leave your email and we will write to you when it is.</p>
            </div>
            <div className="cta-btns">
              <Link href="/contact" className="btn btn-w">Join the waitlist →</Link>
              <Link href="/method" className="btn btn-glass">See our method</Link>
            </div>
          </div>
        </R></div>
      </section>
      <Footer />
    </>
  );
}
