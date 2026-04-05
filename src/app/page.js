'use client';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { R, SlideIn, Tilt, Wave } from '@/components/UI';
import Link from 'next/link';

/* ══════════════════════════════════════════
   DATA
══════════════════════════════════════════ */
const TRACKS = [
  {
    id: 'scRNA', n: 'Single-cell analysis', d: 'Clustering, trajectory, annotation',
    full: {
      title: 'Single-Cell RNA-Seq', sub: 'From raw counts to biological insight',
      body: 'Droplet-based and plate-based scRNA-seq, 10x Visium spatial transcriptomics, cell-type deconvolution, trajectory inference, RNA velocity, and cross-modal integration — all on real clinical tissue.',
      tools: ['Seurat v5', 'Scanpy', 'CellRanger', 'scVI', 'Harmony', 'RNA velocity'],
      stats: [{ v: '12', l: 'Modules' }, { v: '3', l: 'Cases' }, { v: '48h', l: 'Lab time' }],
      outcomes: ['Process 10x Chromium data end-to-end', 'Perform unsupervised clustering & annotation', 'Run pseudotime & trajectory analysis', 'Integrate multi-sample datasets with batch correction'],
    }
  },
  {
    id: 'RNA', n: 'Transcriptomics', d: 'DE analysis, pathway enrichment',
    full: {
      title: 'Bulk Transcriptomics', sub: 'Differential expression & pathway reasoning',
      body: 'From FASTQ to biological interpretation — DE analysis, batch correction, pathway enrichment, splicing analysis, and fusion detection. The analytical foundation for understanding gene regulation.',
      tools: ['DESeq2', 'edgeR', 'STAR', 'GSEA', 'Leafcutter'],
      stats: [{ v: '8', l: 'Modules' }, { v: '4', l: 'Datasets' }, { v: '32h', l: 'Lab time' }],
      outcomes: ['Run DESeq2 & edgeR pipelines from scratch', 'Interpret pathway enrichment results', 'Detect splicing events & gene fusions', 'Build reproducible Nextflow workflows'],
    }
  },
  {
    id: 'WES', n: 'Exome & genome analysis', d: 'Variant calling, CNV, SV detection',
    full: {
      title: 'WES / WGS Analysis', sub: 'Germline & somatic variant interpretation',
      body: 'GATK best-practices variant calling, copy number analysis, structural variant detection, trio analysis for rare disease, and germline carrier screening with ACMG-graded evidence.',
      tools: ['GATK4', 'DeepVariant', 'LUMPY', 'CNVkit', 'ANNOVAR'],
      stats: [{ v: '9', l: 'Modules' }, { v: '5', l: 'Cases' }, { v: '36h', l: 'Lab time' }],
      outcomes: ['Run GATK germline & somatic pipelines', 'Detect & interpret CNVs and SVs', 'Analyse trios for rare disease diagnosis', 'Classify variants using ACMG/AMP criteria'],
    }
  },
  {
    id: 'ONCO', n: 'Cancer genomics', d: 'Somatic, TMB, signatures, ctDNA',
    full: {
      title: 'Cancer Genomics', sub: 'Somatic analysis & precision oncology',
      body: 'Tumor-normal pipelines, mutational signature deconvolution, TMB & MSI calling, ctDNA liquid biopsy analysis, clonality estimation, and actionable target identification for precision oncology.',
      tools: ['Mutect2', 'SigProfiler', 'FACETS', 'ichorCNA', 'OncoKB'],
      stats: [{ v: '11', l: 'Modules' }, { v: '4', l: 'Tumor cases' }, { v: '44h', l: 'Lab time' }],
      outcomes: ['Build tumor-normal somatic pipelines', 'Deconvolve mutational signatures', 'Interpret TMB, MSI & ctDNA results', 'Prioritise actionable variants for oncology'],
    }
  },
  {
    id: 'META', n: 'Metagenomics', d: 'Community profiling, AMR',
    full: {
      title: 'Metagenomics & Microbiome', sub: 'Community profiling to AMR detection',
      body: 'Shotgun and amplicon-based profiling, functional annotation, antimicrobial resistance gene detection, virome characterisation, and clinical microbiome interpretation from ICU-grade samples.',
      tools: ['Kraken2', 'MetaPhlAn', 'HUMAnN3', 'AMRFinder', 'QIIME2'],
      stats: [{ v: '7', l: 'Modules' }, { v: '2', l: 'Cases' }, { v: '28h', l: 'Lab time' }],
      outcomes: ['Profile microbial communities shotgun & amplicon', 'Annotate functional pathways', 'Detect AMR genes in clinical samples', 'Interpret microbiome data for clinical context'],
    }
  },
  {
    id: 'CLIN', n: 'Clinical interpretation', d: 'ACMG/AMP classification, reporting',
    full: {
      title: 'Clinical Interpretation', sub: 'ACMG/AMP classification & reporting',
      body: 'Evidence curation, phenotype-genotype reasoning, ACMG/AMP variant classification, pharmacogenomics, and structured clinical report writing — the judgment layer that separates competent from dangerous.',
      tools: ['ClinVar', 'OMIM', 'VarSome', 'InterVar', 'ClinGen'],
      stats: [{ v: '10', l: 'Modules' }, { v: '6', l: 'VUS reviews' }, { v: '40h', l: 'Lab time' }],
      outcomes: ['Apply ACMG/AMP 2015 classification guidelines', 'Navigate ClinVar & ClinGen evidence', 'Write structured variant clinical reports', 'Reason through VUS & conflicting evidence'],
    }
  },
];

/* ══════════════════════════════════════════
   EXPANDED DETAIL PANEL (slide-in from right — unchanged)
══════════════════════════════════════════ */
function ExpandedPanel({ track, onClose }) {
  const [vis, setVis] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVis(true), 16); return () => clearTimeout(t); }, []);
  const close = () => { setVis(false); setTimeout(onClose, 400); };

  return (
    <div onClick={close} style={{ position:'fixed', inset:0, zIndex:9000, background:'rgba(2,22,17,0.65)', backdropFilter:'blur(7px)', WebkitBackdropFilter:'blur(7px)', opacity:vis?1:0, transition:'opacity 0.35s ease', display:'flex', alignItems:'stretch', justifyContent:'flex-end' }}>
      <div onClick={e=>e.stopPropagation()} style={{ width:'min(540px,96vw)', height:'100%', display:'flex', flexDirection:'column', background:'linear-gradient(170deg,#031f18 0%,#053d2e 35%,#076b52 75%,#0a8868 100%)', borderLeft:'1px solid rgba(93,219,181,0.18)', boxShadow:'-48px 0 120px rgba(2,20,15,0.55)', transform:vis?'translateX(0)':'translateX(100%)', transition:'transform 0.40s cubic-bezier(0.22,1,0.36,1)', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:-100, right:-60, width:360, height:360, background:'radial-gradient(circle,rgba(93,219,181,0.16) 0%,transparent 70%)', pointerEvents:'none', zIndex:0 }} />
        <div style={{ position:'absolute', bottom:-60, left:-40, width:300, height:300, background:'radial-gradient(circle,rgba(13,158,122,0.12) 0%,transparent 70%)', pointerEvents:'none', zIndex:0 }} />
        <div style={{ position:'absolute', top:0, left:0, right:0, height:1, background:'linear-gradient(90deg,transparent,rgba(93,219,181,0.55) 50%,transparent)', zIndex:1 }} />

        {/* Header */}
        <div style={{ padding:'32px 36px 24px', borderBottom:'1px solid rgba(93,219,181,0.10)', position:'relative', zIndex:2, display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:16 }}>
          <div style={{ flex:1 }}>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:12 }}>
              <span style={{ fontFamily:'var(--mono)', fontSize:9.5, color:'var(--jade)', letterSpacing:'0.18em', textTransform:'uppercase', padding:'4px 10px', borderRadius:100, background:'rgba(93,219,181,0.07)', border:'1px solid rgba(93,219,181,0.15)' }}>{track.id}</span>
              <span style={{ width:1, height:12, background:'rgba(255,255,255,0.12)' }} />
              <span style={{ fontFamily:'var(--mono)', fontSize:9.5, color:'rgba(255,255,255,0.30)', letterSpacing:'0.12em', textTransform:'uppercase' }}>Track Detail</span>
            </div>
            <h2 style={{ fontFamily:'var(--display)', fontSize:'clamp(22px,3.5vw,30px)', fontWeight:800, color:'#fff', letterSpacing:'-0.03em', lineHeight:1.08, marginBottom:8 }}>{track.full.title}</h2>
            <p style={{ fontSize:12.5, color:'rgba(255,255,255,0.42)', lineHeight:1.6 }}>{track.full.sub}</p>
          </div>
          <button onClick={close} style={{ width:36, height:36, borderRadius:'50%', background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.10)', color:'rgba(255,255,255,0.45)', fontSize:20, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', transition:'all 0.2s', flexShrink:0 }}
            onMouseEnter={e=>{e.currentTarget.style.background='rgba(255,255,255,0.13)';e.currentTarget.style.color='#fff';}}
            onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,0.06)';e.currentTarget.style.color='rgba(255,255,255,0.45)';}}>×</button>
        </div>

        {/* Stats */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', background:'rgba(0,0,0,0.15)', borderBottom:'1px solid rgba(93,219,181,0.08)', position:'relative', zIndex:2 }}>
          {track.full.stats.map((s,i) => (
            <div key={i} style={{ padding:'18px 24px', borderRight:i<2?'1px solid rgba(255,255,255,0.05)':'none' }}>
              <div style={{ fontFamily:'var(--display)', fontSize:26, fontWeight:800, color:'var(--jade)', letterSpacing:'-0.03em', lineHeight:1 }}>{s.v}</div>
              <div style={{ fontSize:10.5, color:'rgba(255,255,255,0.32)', marginTop:5, fontFamily:'var(--mono)', letterSpacing:'0.08em', textTransform:'uppercase' }}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* Body */}
        <div style={{ flex:1, overflowY:'auto', padding:'28px 36px', position:'relative', zIndex:2 }}>
          <p style={{ fontSize:14.5, color:'rgba(255,255,255,0.55)', lineHeight:1.90, marginBottom:28 }}>{track.full.body}</p>
          <div style={{ marginBottom:28 }}>
            <div style={{ fontFamily:'var(--mono)', fontSize:9.5, color:'rgba(255,255,255,0.25)', letterSpacing:'0.18em', textTransform:'uppercase', marginBottom:12 }}>Tools & Frameworks</div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:7 }}>
              {track.full.tools.map(t => (
                <span key={t} style={{ padding:'5px 13px', borderRadius:100, background:'rgba(93,219,181,0.06)', border:'1px solid rgba(93,219,181,0.16)', fontFamily:'var(--mono)', fontSize:11, color:'var(--jade)', letterSpacing:'0.04em', transition:'all 0.2s' }}
                  onMouseEnter={e=>{e.currentTarget.style.background='rgba(93,219,181,0.13)';e.currentTarget.style.borderColor='rgba(93,219,181,0.32)';}}
                  onMouseLeave={e=>{e.currentTarget.style.background='rgba(93,219,181,0.06)';e.currentTarget.style.borderColor='rgba(93,219,181,0.16)';}}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div style={{ background:'rgba(255,255,255,0.03)', border:'1px solid rgba(93,219,181,0.10)', borderRadius:16, padding:'20px 22px', marginBottom:20 }}>
            <div style={{ fontFamily:'var(--mono)', fontSize:9.5, color:'var(--jade)', letterSpacing:'0.15em', textTransform:'uppercase', marginBottom:14 }}>What you will build</div>
            {track.full.outcomes.map((item,i) => (
              <div key={i} style={{ display:'flex', gap:12, alignItems:'flex-start', marginBottom:i<track.full.outcomes.length-1?11:0 }}>
                <span style={{ color:'var(--jade)', fontSize:10, lineHeight:'21px', flexShrink:0 }}>◆</span>
                <span style={{ fontSize:13.5, color:'rgba(255,255,255,0.52)', lineHeight:1.65 }}>{item}</span>
              </div>
            ))}
          </div>
          <div style={{ background:'linear-gradient(135deg,rgba(93,219,181,0.06),rgba(93,219,181,0.02))', border:'1px solid rgba(93,219,181,0.12)', borderRadius:14, padding:'16px 20px', display:'flex', gap:14, alignItems:'flex-start' }}>
            <span style={{ fontSize:22, lineHeight:1, flexShrink:0 }}>🔬</span>
            <div>
              <div style={{ fontSize:12.5, fontWeight:600, color:'rgba(255,255,255,0.65)', marginBottom:4 }}>Rare disease, oncology & microbiome cases</div>
              <div style={{ fontSize:12, color:'rgba(255,255,255,0.32)', lineHeight:1.6 }}>Real de-identified patient datasets — not toy data. Same quality issues and edge cases as a real diagnostic lab.</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding:'20px 36px 28px', borderTop:'1px solid rgba(93,219,181,0.08)', position:'relative', zIndex:2, display:'flex', gap:10 }}>
          <Link href="/programs" style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:8, height:48, borderRadius:13, background:'linear-gradient(135deg,rgba(93,219,181,0.14),rgba(93,219,181,0.07))', border:'1px solid rgba(93,219,181,0.24)', color:'var(--jade)', fontSize:13.5, fontWeight:600, transition:'all 0.25s' }}
            onMouseEnter={e=>{e.currentTarget.style.background='rgba(93,219,181,0.22)';e.currentTarget.style.borderColor='rgba(93,219,181,0.42)';}}
            onMouseLeave={e=>{e.currentTarget.style.background='linear-gradient(135deg,rgba(93,219,181,0.14),rgba(93,219,181,0.07))';e.currentTarget.style.borderColor='rgba(93,219,181,0.24)';}}>
            Enroll in this track →
          </Link>
          <button onClick={close} style={{ width:48, height:48, borderRadius:13, background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)', color:'rgba(255,255,255,0.35)', cursor:'pointer', transition:'all 0.2s', display:'flex', alignItems:'center', justifyContent:'center', fontSize:16 }}
            onMouseEnter={e=>{e.currentTarget.style.background='rgba(255,255,255,0.09)';e.currentTarget.style.color='rgba(255,255,255,0.65)';}}
            onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,0.04)';e.currentTarget.style.color='rgba(255,255,255,0.35)';}}>✕</button>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   CORNER GLASS DECORATIONS
══════════════════════════════════════════ */
function CornerGlass() {
  const corners = [
    { top:0, left:0,
      background:'linear-gradient(135deg, rgba(255,255,255,0.10) 0%, rgba(93,219,181,0.06) 60%, transparent 100%)',
      borderRight:'1px solid rgba(255,255,255,0.09)', borderBottom:'1px solid rgba(255,255,255,0.09)',
      borderRadius:'0 0 72px 0' },
    { top:0, right:0,
      background:'linear-gradient(225deg, rgba(255,255,255,0.10) 0%, rgba(93,219,181,0.06) 60%, transparent 100%)',
      borderLeft:'1px solid rgba(255,255,255,0.09)', borderBottom:'1px solid rgba(255,255,255,0.09)',
      borderRadius:'0 0 0 72px' },
    { bottom:0, left:0,
      background:'linear-gradient(45deg, rgba(255,255,255,0.07) 0%, rgba(93,219,181,0.04) 60%, transparent 100%)',
      borderRight:'1px solid rgba(255,255,255,0.06)', borderTop:'1px solid rgba(255,255,255,0.06)',
      borderRadius:'0 72px 0 0' },
    { bottom:0, right:0,
      background:'linear-gradient(315deg, rgba(255,255,255,0.07) 0%, rgba(93,219,181,0.04) 60%, transparent 100%)',
      borderLeft:'1px solid rgba(255,255,255,0.06)', borderTop:'1px solid rgba(255,255,255,0.06)',
      borderRadius:'72px 0 0 0' },
  ];
  return (
    <>
      {corners.map((s, i) => (
        <div key={i} style={{
          position:'absolute', width:150, height:150,
          pointerEvents:'none', zIndex:3,
          backdropFilter:'blur(20px) saturate(1.4)',
          WebkitBackdropFilter:'blur(20px) saturate(1.4)',
          ...s,
        }} />
      ))}
    </>
  );
}

/* ══════════════════════════════════════════
   WATER SHIMMER (plays during slide transition)
══════════════════════════════════════════ */
function WaterShimmer({ active }) {
  return (
    <div style={{ position:'absolute', inset:0, zIndex:20, pointerEvents:'none', overflow:'hidden' }}>
      {/* Main wave sweep */}
      <div style={{
        position:'absolute', inset:0,
        background:'linear-gradient(108deg, transparent 15%, rgba(255,255,255,0.03) 30%, rgba(93,219,181,0.07) 45%, rgba(255,255,255,0.05) 55%, rgba(93,219,181,0.04) 70%, transparent 85%)',
        transform: active ? 'translateX(120%)' : 'translateX(-120%)',
        transition: active ? 'transform 0.80s cubic-bezier(0.22,1,0.36,1)' : 'transform 0s',
      }} />
      {/* Secondary ripple */}
      <div style={{
        position:'absolute', inset:0,
        background:'linear-gradient(108deg, transparent 25%, rgba(255,255,255,0.02) 42%, rgba(93,219,181,0.05) 50%, transparent 65%)',
        transform: active ? 'translateX(120%)' : 'translateX(-120%)',
        transition: active ? 'transform 0.80s cubic-bezier(0.22,1,0.36,1) 0.08s' : 'transform 0s',
      }} />
      {/* Vignette pulse */}
      <div style={{
        position:'absolute', inset:0,
        background:'radial-gradient(ellipse at center, transparent 40%, rgba(3,30,20,0.18) 100%)',
        opacity: active ? 1 : 0,
        transition:'opacity 0.3s',
      }} />
    </div>
  );
}

/* ══════════════════════════════════════════
   TRACKS VIEW (full-viewport track selector)
══════════════════════════════════════════ */
function TracksView({ onBack, onSelect, visible }) {
  const [entered, setEntered] = useState(false);
  const [hov, setHov] = useState(null);

  useEffect(() => {
    if (visible) {
      const t = setTimeout(() => setEntered(true), 80);
      return () => clearTimeout(t);
    } else {
      setEntered(false);
    }
  }, [visible]);

  const stagger = (i, base = 0.18) => ({
    opacity: entered ? 1 : 0,
    transform: entered ? 'translateY(0)' : 'translateY(26px)',
    transition: `opacity 0.65s cubic-bezier(0.22,1,0.36,1) ${base + i * 0.07}s, transform 0.65s cubic-bezier(0.22,1,0.36,1) ${base + i * 0.07}s`,
  });

  return (
    <div style={{ minHeight:'100vh', padding:'100px 0 60px', display:'flex', flexDirection:'column', justifyContent:'center', position:'relative', zIndex:2 }}>
      <div className="ctn">

        {/* Back button */}
        <div style={{ opacity:entered?1:0, transform:entered?'translateY(0)':'translateY(-14px)', transition:'all 0.50s cubic-bezier(0.22,1,0.36,1) 0.08s', marginBottom:44 }}>
          <button onClick={onBack} style={{ display:'inline-flex', alignItems:'center', gap:9, fontFamily:'var(--mono)', fontSize:10.5, color:'rgba(255,255,255,0.40)', letterSpacing:'0.14em', textTransform:'uppercase', background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.09)', borderRadius:10, padding:'9px 18px', cursor:'pointer', transition:'all 0.25s' }}
            onMouseEnter={e=>{e.currentTarget.style.background='rgba(255,255,255,0.10)';e.currentTarget.style.color='rgba(255,255,255,0.75)';e.currentTarget.style.borderColor='rgba(255,255,255,0.17)';}}
            onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,0.05)';e.currentTarget.style.color='rgba(255,255,255,0.40)';e.currentTarget.style.borderColor='rgba(255,255,255,0.09)';}}>
            ← Back to overview
          </button>
        </div>

        {/* Header */}
        <div style={{ ...stagger(0, 0.12), marginBottom:44 }}>
          <div style={{ fontFamily:'var(--mono)', fontSize:9.5, color:'var(--jade)', letterSpacing:'0.20em', textTransform:'uppercase', marginBottom:14, display:'flex', alignItems:'center', gap:10 }}>
            <span style={{ width:22, height:1, background:'var(--jade)', display:'inline-block', flexShrink:0 }} />
            Deep dive into computational biology
          </div>
          <h2 style={{ fontFamily:'var(--display)', fontSize:'clamp(34px,5.5vw,60px)', fontWeight:800, color:'#fff', letterSpacing:'-0.043em', lineHeight:0.96, marginBottom:14 }}>
            Choose your<br /><em style={{ fontStyle:'italic', fontWeight:400, color:'var(--jade)' }}>track.</em>
          </h2>
          <p style={{ fontSize:14, color:'rgba(255,255,255,0.38)', lineHeight:1.78, maxWidth:500 }}>
            Six rigorous tracks. Real clinical datasets. Production-grade pipelines. Click any track to explore what you will build.
          </p>
        </div>

        {/* 3×2 track grid */}
        <div className="tracks-grid">
          {TRACKS.map((tr, i) => {
            const isHov = hov === tr.id;
            return (
              <div key={tr.id} style={stagger(i, 0.20)}>
                <button
                  onClick={() => onSelect(tr)}
                  onMouseEnter={() => setHov(tr.id)}
                  onMouseLeave={() => setHov(null)}
                  style={{
                    width:'100%', textAlign:'left', cursor:'pointer',
                    padding:'22px 20px', borderRadius:18,
                    background: isHov ? 'rgba(255,255,255,0.13)' : 'rgba(255,255,255,0.07)',
                    border: `1px solid ${isHov ? 'rgba(93,219,181,0.32)' : 'rgba(255,255,255,0.09)'}`,
                    backdropFilter:'blur(32px) saturate(1.6)',
                    WebkitBackdropFilter:'blur(32px) saturate(1.6)',
                    boxShadow: isHov
                      ? '0 20px 48px rgba(0,0,0,0.22), inset 0 1.5px 0 rgba(255,255,255,0.16)'
                      : 'inset 0 1px 0 rgba(255,255,255,0.07)',
                    transform: isHov ? 'translateY(-5px)' : 'translateY(0)',
                    transition:'all 0.32s cubic-bezier(0.22,1,0.36,1)',
                    display:'block',
                  }}
                >
                  <div style={{ fontFamily:'var(--mono)', fontSize:9, color:isHov?'var(--jade)':'rgba(93,219,181,0.55)', letterSpacing:'0.14em', textTransform:'uppercase', marginBottom:10, transition:'color 0.28s' }}>{tr.id}</div>
                  <h3 style={{ fontFamily:'var(--display)', fontSize:17, fontWeight:700, color:'#fff', letterSpacing:'-0.022em', lineHeight:1.12, marginBottom:8 }}>{tr.n}</h3>
                  <p style={{ fontSize:11.5, color:'rgba(255,255,255,0.38)', lineHeight:1.68, marginBottom:14 }}>{tr.d}</p>
                  <div style={{ display:'flex', flexWrap:'wrap', gap:5, marginBottom:16 }}>
                    {tr.full.tools.slice(0,3).map(t => (
                      <span key={t} style={{ padding:'3px 9px', borderRadius:100, background:'rgba(93,219,181,0.06)', border:'1px solid rgba(93,219,181,0.14)', fontFamily:'var(--mono)', fontSize:9, color:'rgba(93,219,181,0.75)', letterSpacing:'0.03em' }}>{t}</span>
                    ))}
                  </div>
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                    <span style={{ fontFamily:'var(--mono)', fontSize:9.5, color:'rgba(255,255,255,0.22)' }}>{tr.full.stats[0].v} modules</span>
                    <span style={{ fontSize:12, color:'var(--jade)', opacity:isHov?1:0.42, transform:isHov?'translateX(4px)':'translateX(0)', transition:'all 0.3s' }}>Explore →</span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   HERO  (sliding container: [TRACKS | HERO])
   translateX(-50%) → shows HERO (right panel)
   translateX(0)    → shows TRACKS (left panel)
   Hero exits RIGHT, Tracks enter from LEFT  ✓
══════════════════════════════════════════ */
function Hero() {
  const [ld, setLd] = useState(false);
  const [slide, setSlide] = useState('hero');
  const [shimmer, setShimmer] = useState(false);
  const [active, setActive] = useState(null);
  const [hovCTA, setHovCTA] = useState(false);

  useEffect(() => { const t = setTimeout(() => setLd(true), 80); return () => clearTimeout(t); }, []);

  const slideTo = (target) => {
    setShimmer(true);
    setSlide(target);
    setTimeout(() => setShimmer(false), 950);
  };

  const anim = d => ({
    opacity: ld ? 1 : 0,
    transform: ld ? 'translateY(0)' : 'translateY(22px)',
    transition: `opacity 1.1s cubic-bezier(0.22,1,0.36,1) ${d}s, transform 1.1s cubic-bezier(0.22,1,0.36,1) ${d}s`,
  });

  return (
    <section className="hero" style={{ padding:0, overflow:'hidden', alignItems:'flex-start', display:'block', minHeight:'100vh', position:'relative' }}>
      {/* Background */}
      <div className="blob blob-a" /><div className="blob blob-b" /><div className="blob blob-c" />
      <div className="hero-refraction" /><div className="hero-dots" />

      {/* Water shimmer */}
      <WaterShimmer active={shimmer} />

      {/* ── Sliding belt: [TRACKS panel | HERO panel] ─────────────────
          translateX(-50%) of the 200%-wide belt = -100vw
          → belt shifts left → HERO (right half) becomes visible
          translateX(0)    → TRACKS (left half) becomes visible
      ───────────────────────────────────────────────────────────── */}
      <div style={{
        display:'flex',
        width:'200%',
        transform: slide === 'tracks' ? 'translateX(0)' : 'translateX(-50%)',
        transition:'transform 0.78s cubic-bezier(0.22,1,0.36,1)',
        willChange:'transform',
        position:'relative', zIndex:2,
      }}>

        {/* ── LEFT PANEL: Tracks selector ── */}
        <div style={{ width:'50%', flexShrink:0 }}>
          <TracksView
            onBack={() => slideTo('hero')}
            onSelect={setActive}
            visible={slide === 'tracks'}
          />
        </div>

        {/* ── RIGHT PANEL: Original hero content ── */}
        <div style={{ width:'50%', flexShrink:0, minHeight:'100vh', padding:'120px 0 60px', display:'flex', alignItems:'flex-start' }}>
          <div className="ctn">
            <div className="hero-split">

              {/* ── Copy (left) ── */}
              <div style={{ ...anim(0.08), display:'flex', flexDirection:'column', alignItems:'flex-start' }}>
                <span className="eyebrow eyebrow-jade eyebrow-pill" style={{ marginBottom:26 }}>From Sequence to Insight</span>
                <h1 style={{ fontFamily:"'Newsreader', Georgia, serif", fontSize:'clamp(40px,5.2vw,68px)', fontWeight:800, color:'#fff', marginBottom:26, lineHeight:0.94, letterSpacing:'-0.03em' }}>
                  Demystifying<br />
                  <em style={{ fontStyle:'italic', fontWeight:400, color:'var(--jade)' }}>genomics</em><br />
                  with rigor.
                </h1>
                <p style={{ fontSize:'clamp(15px,1.35vw,18px)', color:'rgba(255,255,255,0.48)', lineHeight:1.84, maxWidth:460, marginBottom:38 }}>
                  Sequencing has become easier. Interpretation has not. We teach the analytical precision and clinical reasoning that turn raw data into decisions.
                </p>
                <div style={{ display:'flex', gap:13, flexWrap:'wrap', marginBottom:48 }}>
                  <Link href="/programs" className="btn btn-w">Explore Programs →</Link>
                  <Link href="/method" className="btn btn-glass">See how we teach</Link>
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:16, flexWrap:'wrap' }}>
                  <span style={{ fontFamily:'var(--mono)', fontSize:9.5, letterSpacing:'0.18em', textTransform:'uppercase', color:'rgba(255,255,255,0.18)' }}>Learners from</span>
                  {['AIIMS','SANGER','NCBS','IGIB','NIBMG'].map(n => (
                    <span key={n} style={{ fontSize:10.5, fontWeight:600, color:'rgba(255,255,255,0.26)', letterSpacing:'0.06em', textTransform:'uppercase', transition:'color 0.3s', cursor:'default' }}
                      onMouseEnter={e=>e.target.style.color='rgba(255,255,255,0.62)'}
                      onMouseLeave={e=>e.target.style.color='rgba(255,255,255,0.26)'}>{n}</span>
                  ))}
                </div>
              </div>

              {/* ── Glass panel (right) ── */}
              <div style={{ ...anim(0.22), alignSelf:'stretch', display:'flex', flexDirection:'column' }}>
                <div className="hero-panel" style={{ flex:1 }}>
                  {/* Frosted sheen layers */}
                  <div style={{ position:'absolute', inset:0, borderRadius:'inherit', background:'linear-gradient(145deg,rgba(255,255,255,0.11) 0%,rgba(255,255,255,0.04) 50%,transparent 80%)', pointerEvents:'none', zIndex:0 }} />
                  <div style={{ position:'absolute', top:-60, right:-40, width:220, height:220, background:'radial-gradient(circle,rgba(255,255,255,0.09) 0%,transparent 70%)', pointerEvents:'none', zIndex:0 }} />
                  {/* Top edge highlight */}
                  <div style={{ position:'absolute', top:0, left:'8%', right:'8%', height:1, background:'linear-gradient(90deg,transparent,rgba(255,255,255,0.38) 50%,transparent)', zIndex:1, borderRadius:99 }} />

                  {/* Panel header */}
                  <div style={{ padding:'20px 22px 16px', borderBottom:'1px solid rgba(255,255,255,0.10)', position:'relative', zIndex:2, display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:10 }}>
                    <div>
                      <div style={{ fontFamily:'var(--mono)', fontSize:9, color:'rgba(255,255,255,0.60)', letterSpacing:'0.20em', textTransform:'uppercase', marginBottom:9 }}>Inside the Training</div>
                      <h3 style={{ fontFamily:'var(--display)', fontSize:20, fontWeight:700, color:'#fff', letterSpacing:'-0.025em', lineHeight:1.14, marginBottom:7 }}>Real pipelines.<br />Real reasoning.</h3>
                      <p style={{ fontSize:11.5, color:'rgba(255,255,255,0.55)', lineHeight:1.55, maxWidth:215 }}>Every module moves from raw data to defensible interpretation.</p>
                    </div>
                    <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:5, flexShrink:0 }}>
                      <span style={{ padding:'5px 11px', borderRadius:100, background:'rgba(255,255,255,0.12)', border:'1px solid rgba(255,255,255,0.22)', fontFamily:'var(--mono)', fontSize:8.5, color:'rgba(255,255,255,0.75)', letterSpacing:'0.14em', whiteSpace:'nowrap' }}>CASE-LED</span>
                      <span style={{ padding:'5px 11px', borderRadius:100, background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.14)', fontFamily:'var(--mono)', fontSize:8.5, color:'rgba(255,255,255,0.50)', letterSpacing:'0.12em', whiteSpace:'nowrap' }}>6 TRACKS</span>
                    </div>
                  </div>

                  {/* ── "Deep dive" CTA — clicks → slides to tracks ── */}
                  <div style={{ padding:'10px 12px', position:'relative', zIndex:2 }}>
                    <button
                      onClick={() => slideTo('tracks')}
                      onMouseEnter={() => setHovCTA(true)}
                      onMouseLeave={() => setHovCTA(false)}
                      style={{
                        width:'100%', textAlign:'left', cursor:'pointer',
                        padding:'18px 18px 16px', borderRadius:14,
                        background: hovCTA ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.08)',
                        border: `1px solid ${hovCTA ? 'rgba(255,255,255,0.26)' : 'rgba(255,255,255,0.13)'}`,
                        boxShadow: hovCTA
                          ? 'inset 0 1.5px 0 rgba(255,255,255,0.20), 0 10px 28px rgba(0,0,0,0.10)'
                          : 'inset 0 1px 0 rgba(255,255,255,0.10)',
                        transform: hovCTA ? 'scale(1.015)' : 'scale(1)',
                        transition:'all 0.30s cubic-bezier(0.22,1,0.36,1)',
                      }}
                    >
                      {/* Title + arrow */}
                      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:13 }}>
                        <div style={{ fontFamily:'var(--display)', fontSize:15, fontWeight:700, color:'#fff', letterSpacing:'-0.02em', lineHeight:1.22, maxWidth:190 }}>
                          Deep dive into computational biology
                        </div>
                        <div style={{ width:30, height:30, borderRadius:'50%', background:'rgba(255,255,255,0.10)', border:'1px solid rgba(255,255,255,0.20)', display:'flex', alignItems:'center', justifyContent:'center', color:'rgba(255,255,255,0.75)', fontSize:14, flexShrink:0, transform:hovCTA?'translateX(4px)':'translateX(0)', transition:'transform 0.30s' }}>→</div>
                      </div>

                      {/* Track ID pills */}
                      <div style={{ display:'flex', flexWrap:'wrap', gap:5, marginBottom:12 }}>
                        {TRACKS.map(tr => (
                          <span key={tr.id} style={{ padding:'3px 9px', borderRadius:100, background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.14)', fontFamily:'var(--mono)', fontSize:8.5, color:'rgba(255,255,255,0.58)', letterSpacing:'0.08em' }}>{tr.id}</span>
                        ))}
                      </div>

                      {/* Hint line */}
                      <div style={{ fontSize:10.5, color:'rgba(255,255,255,0.36)', fontFamily:'var(--mono)', letterSpacing:'0.06em' }}>
                        6 tracks available · click to explore
                      </div>
                    </button>
                  </div>

                  {/* Footer metrics */}
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', borderTop:'1px solid rgba(255,255,255,0.09)', position:'relative', zIndex:2, marginTop:4 }}>
                    {[
                      { v:'OUTPUT', sub:'Production-grade workflows', mono:true },
                      { v:'40+', sub:'Institutions', mono:false },
                      { v:'6', sub:'Core tracks', mono:false },
                    ].map((m,i) => (
                      <div key={i} style={{ padding:'13px 14px', borderRight:i<2?'1px solid rgba(255,255,255,0.08)':'none' }}>
                        <div style={{ fontFamily:m.mono?'var(--mono)':'var(--display)', fontSize:m.mono?8.5:20, fontWeight:m.mono?500:800, color:m.mono?'rgba(255,255,255,0.45)':'#fff', letterSpacing:m.mono?'0.10em':'-0.02em', lineHeight:1.1, textTransform:m.mono?'uppercase':'none' }}>{m.v}</div>
                        <div style={{ fontSize:9.5, color:'rgba(255,255,255,0.38)', marginTop:4, lineHeight:1.45 }}>{m.sub}</div>
                      </div>
                    ))}
                  </div>

                  {/* ── Included highlights ── */}
                  <div style={{ padding:'16px 16px 14px', position:'relative', zIndex:2, borderTop:'1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ fontFamily:'var(--mono)', fontSize:8.5, color:'rgba(255,255,255,0.22)', letterSpacing:'0.17em', textTransform:'uppercase', marginBottom:12 }}>Included in every track</div>
                    {[
                      { icon:'◆', label:'Certificate of completion' },
                      { icon:'→', label:'Lifetime access to all materials' },
                      { icon:'✦', label:'Live Q&A with instructors' },
                      { icon:'⬡', label:'Private cohort community' },
                    ].map((item, i, arr) => (
                      <div key={i} style={{ display:'flex', alignItems:'center', gap:10, padding:'7px 0', borderBottom: i < arr.length - 1 ? '1px solid rgba(255,255,255,0.045)' : 'none' }}>
                        <span style={{ color:'var(--jade)', fontSize:8, flexShrink:0, width:12, textAlign:'center', opacity:0.7 }}>{item.icon}</span>
                        <span style={{ fontSize:11.5, color:'rgba(255,255,255,0.44)', lineHeight:1.4 }}>{item.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* ── Decorative pipeline sequence ── */}
                  <div style={{ padding:'10px 16px 16px', display:'flex', gap:4, alignItems:'center', flexWrap:'wrap', position:'relative', zIndex:2, borderTop:'1px solid rgba(255,255,255,0.05)' }}>
                    {['FASTQ','▸','QC','▸','Align','▸','Quant','▸','DE','▸','Interpret'].map((s, i) => (
                      <span key={i} style={{ fontFamily:'var(--mono)', fontSize:8, color: s === '▸' ? 'rgba(255,255,255,0.14)' : 'rgba(93,219,181,0.38)', letterSpacing:'0.05em', lineHeight:1 }}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>{/* end sliding belt */}

      {/* Scroll hint — centred on the hero panel */}
      <div className="scroll-hint" style={{ opacity:ld&&slide==='hero'?1:0, transition:'opacity 1s 1.4s' }}>
        <span>Scroll</span><div className="scroll-line" />
      </div>

      {/* Detail slide-out (unchanged) */}
      {active && <ExpandedPanel track={active} onClose={() => setActive(null)} />}
    </section>
  );
}

/* ══════════════════════════════════════════
   REMAINING SECTIONS (unchanged)
══════════════════════════════════════════ */
function Dashboard() {
  return (
    <section className="sec sec-cream" id="dashboard">
      <div className="ctn">
        <div className="dash-layout">
          <div className="dash-copy">
            <R><span className="eyebrow eyebrow-teal">Inside the training</span></R>
            <R d={0.06}><h2 className="h-section" style={{ fontSize:'clamp(30px,4vw,48px)' }}>Real pipelines.<br /><span style={{ color:'var(--t2)' }}>Real reasoning.</span></h2></R>
            <R d={0.12}><p className="sec-p" style={{ color:'var(--ink-55)' }}>Every module moves from raw sequencing data to defensible interpretation — with the quality controls, edge cases, and clinical reasoning that real diagnostic labs face daily.</p></R>
            <R d={0.18}><p style={{ fontSize:14, lineHeight:1.82, color:'var(--ink-40)', marginBottom:28 }}>We cover single-cell RNA-seq, spatial transcriptomics, bulk transcriptomics, whole exome and genome sequencing, somatic mutation analysis, copy number variation, metagenomics, and clinical variant interpretation.</p></R>
            <R d={0.22}><div style={{ display:'flex', gap:12 }}><Link href="/programs" className="btn btn-teal btn-sm">View all programs</Link><Link href="/method" className="btn btn-outline btn-sm">Our method</Link></div></R>
          </div>
          <SlideIn d={0.15}>
            <Tilt className="glass-teal" style={{ padding:28 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', paddingBottom:16, marginBottom:16, borderBottom:'1px solid var(--w05)', position:'relative', zIndex:1 }}>
                <div>
                  <h3 style={{ fontFamily:'var(--display)', fontSize:21, fontWeight:700, color:'#fff', letterSpacing:'-0.02em', lineHeight:1.1 }}>Training<br />Dashboard</h3>
                  <p style={{ fontSize:12, color:'rgba(255,255,255,0.4)', marginTop:5, lineHeight:1.5, maxWidth:220 }}>Live modules covering the full spectrum of modern genomics.</p>
                </div>
                <span className="badge badge-jade">LIVE LABS</span>
              </div>
              <div className="dc-rows" style={{ marginBottom:16 }}>
                {[{id:'scRNA',n:'Single-cell RNA-seq',d:'Clustering, trajectory, cell annotation'},{id:'SPATIAL',n:'Spatial transcriptomics',d:'Visium, MERFISH, tissue mapping'},{id:'RNA',n:'Bulk transcriptomics',d:'DE, pathway enrichment, splicing'},{id:'WES/WGS',n:'Exome & genome analysis',d:'Variant calling, CNV, SV detection'},{id:'ONCO',n:'Cancer genomics',d:'Somatic, TMB, signatures, ctDNA'},{id:'META',n:'Metagenomics',d:'Community profiling, AMR, virome'},{id:'CLIN',n:'Clinical interpretation',d:'ACMG/AMP, reporting, curation'}].map(r => (
                  <div key={r.id} className="dc-row"><span className="dc-row-id">{r.id}</span><div><div className="dc-row-name">{r.n}</div><div className="dc-row-desc">{r.d}</div></div><span className="dc-row-dot" /></div>
                ))}
              </div>
              <div className="dc-metrics">
                <div className="dc-m"><div className="dc-m-v">97%</div><div className="dc-m-l">Completion rate</div></div>
                <div className="dc-m"><div className="dc-m-v">50+</div><div className="dc-m-l">Institutions</div></div>
                <div className="dc-m"><div className="dc-m-v">10</div><div className="dc-m-l">Core tracks</div></div>
              </div>
            </Tilt>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}

function Difference() {
  const items = [
    { icon:'◊', title:'Clinical-grade datasets', text:'De-identified patient WGS, tumor-normal exomes, scRNA-seq from clinical biopsies, shotgun metagenomics from ICU samples. The same artifacts, batch effects, and quality issues you face in real diagnostic pipelines.' },
    { icon:'→', title:'End-to-end reasoning', text:'Every module is a complete arc: from raw FASTQ through QC, alignment, quantification, analysis, and interpretation. No disconnected tutorials — only integrated workflows with clinical context.' },
    { icon:'✦', title:'Interpretation as discipline', text:'Variant classification is not a lookup table. Expression analysis is not a volcano plot. We teach the judgment, evidence weighting, and clinical reasoning that separates competent from dangerous.' },
    { icon:'⬡', title:'Reproducible workflows', text:'Nextflow, Snakemake, containerization, version control. Every pipeline you build is production-grade, auditable, and ready for clinical or research deployment.' },
    { icon:'◇', title:'Multi-omics integration', text:'Single modalities tell partial stories. We teach how to connect WGS, RNA-seq, ATAC-seq, methylation, and spatial data into coherent biological narratives.' },
    { icon:'△', title:'Edge cases are the curriculum', text:'Mosaic variants. Low-purity tumors. Contaminated metagenomics samples. Ambiguous splice effects. We deliberately surface the scenarios where real confusion happens.' },
  ];
  return (
    <section className="sec sec-warm" id="method">
      <div className="ctn">
        <R><span className="eyebrow eyebrow-teal">What makes this different</span></R>
        <R d={0.06}><h2 className="h-section" style={{ fontSize:'clamp(30px,4.5vw,52px)', maxWidth:620 }}>Built on practice, <span style={{ color:'var(--ink-30)' }}>not slide decks.</span></h2></R>
        <R d={0.1}><p style={{ fontSize:16, color:'var(--ink-55)', lineHeight:1.85, maxWidth:540, marginBottom:52 }}>A structured environment where you learn how genomic analysis actually works — from sequencing chemistry to clinical sign-out, with all the ambiguity intact.</p></R>
        <div className="d-grid">
          {items.map((d,i) => (<R key={i} d={0.06+i*0.05}><div className="d-card card-hover card-gradient-top" style={{ height:'100%' }}><div className="d-icon">{d.icon}</div><h3 className="d-title">{d.title}</h3><p className="d-text">{d.text}</p></div></R>))}
        </div>
      </div>
    </section>
  );
}

function Focus() {
  return (
    <section className="sec sec-colored" id="programs">
      <div className="blob blob-a" style={{ opacity:0.5 }} /><div className="blob blob-b" style={{ opacity:0.3 }} /><div className="dots-overlay" />
      <div className="ctn" style={{ position:'relative', zIndex:2 }}>
        <R><span className="eyebrow eyebrow-jade eyebrow-pill">Areas of Focus</span></R>
        <R d={0.06}><h2 style={{ fontFamily:'var(--display)', fontSize:'clamp(36px,5.5vw,64px)', fontWeight:800, letterSpacing:'-0.045em', lineHeight:0.98, color:'#fff', marginBottom:14 }}>Where we go <em style={{ fontStyle:'italic', fontWeight:400, color:'var(--jade)' }}>deep.</em></h2></R>
        <R d={0.1}><p style={{ fontSize:17, color:'rgba(255,255,255,0.42)', lineHeight:1.82, maxWidth:500, marginBottom:56 }}>Six domains where depth matters more than breadth — covering the full spectrum of modern genomics.</p></R>
        <div className="f-layout">
          <R d={0.12}>
            <div className="f-featured">
              <div style={{ position:'relative', zIndex:1 }}>
                <div style={{ fontFamily:'var(--mono)', fontSize:10, color:'var(--jade)', letterSpacing:'0.14em', marginBottom:14 }}>01 · Flagship Track</div>
                <h3 style={{ fontFamily:'var(--display)', fontSize:'clamp(26px,3vw,38px)', fontWeight:700, color:'#fff', letterSpacing:'-0.03em', marginBottom:14, lineHeight:1.06 }}>Single-Cell &<br />Spatial Transcriptomics</h3>
                <p style={{ fontSize:14, color:'rgba(255,255,255,0.42)', lineHeight:1.82, maxWidth:380, marginBottom:22 }}>From raw counts to biological insight. Droplet-based and plate-based scRNA-seq, 10x Visium spatial transcriptomics, MERFISH, cell-type deconvolution, trajectory inference, RNA velocity. On real clinical tissue.</p>
                <div style={{ display:'flex', gap:5, flexWrap:'wrap' }}>{['Seurat v5','Scanpy','CellRanger','scVI','Harmony','STdeconvolve','RNA velocity'].map(t => (<span key={t} className="chip chip-glass">{t}</span>))}</div>
              </div>
            </div>
          </R>
          <div className="f-stack">
            {[{n:'02',t:'Bulk RNA-Seq & Transcriptomics',p:'Differential expression, batch correction, pathway enrichment, splicing analysis, fusion detection.'},{n:'03',t:'Cancer Genomics & Somatic Analysis',p:'Tumor-normal pipelines, mutation signatures, TMB, MSI, ctDNA, clonality, actionable target identification.'},{n:'04',t:'WES/WGS & Structural Variants',p:'Germline and somatic variant calling, copy number analysis, structural variant detection, trio analysis.'},{n:'05',t:'Metagenomics & Microbiome',p:'Shotgun and amplicon profiling, functional annotation, antimicrobial resistance, virome analysis.'},{n:'06',t:'Clinical Interpretation & Reporting',p:'ACMG/AMP classification, evidence curation, phenotype-genotype reasoning, structured clinical reporting.'}].map((f,i) => (
              <R key={i} d={0.14+i*0.05}><div className="f-mini"><div style={{ fontFamily:'var(--mono)', fontSize:10, color:'var(--jade)', letterSpacing:'0.1em', marginBottom:6 }}>{f.n}</div><h4 style={{ fontFamily:'var(--display)', fontSize:18, fontWeight:700, color:'#fff', letterSpacing:'-0.02em', marginBottom:4 }}>{f.t}</h4><p style={{ fontSize:12.5, color:'rgba(255,255,255,0.35)', lineHeight:1.72 }}>{f.p}</p></div></R>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="sec sec-cream">
      <div className="ctn">
        <div className="phil-grid">
          <div>
            <R><span className="eyebrow eyebrow-teal">Philosophy</span></R>
            <R d={0.06}><div className="pq-box"><p className="pq-text">&ldquo;We do not teach tools. We teach people how to think about genomes — and how to defend those conclusions in a clinical or research context.&rdquo;</p><p className="pq-after">The distance between running a pipeline and interpreting its output is where most training fails. Our entire curriculum is built to close that gap.</p></div></R>
          </div>
          <div className="p-cards">
            {[{i:'01',t:'Systems thinking first',p:'A variant does not exist in isolation. An expression change means nothing without context. We teach genomics as an interconnected system of biological, computational, and clinical reasoning.'},{i:'02',t:'Interpretation over execution',p:'Running GATK is step one. Understanding why a VUS in BRCA2 should not be reported as pathogenic — that is where real expertise lives.'},{i:'03',t:'Edge cases are the curriculum',p:'Mosaic variants at 3% VAF. A tumor with 15% purity. A metagenomics sample contaminated with host DNA. Textbook cases teach concepts. These teach judgment.'},{i:'04',t:'Reproducibility is non-negotiable',p:'Every workflow uses version-controlled containers, locked reference databases, and documented parameter choices. If you cannot reproduce your result, you did not produce a result.'}].map((p,i) => (
              <R key={i} d={0.1+i*0.07}><div className="p-card card-hover"><div className="p-idx">{p.i} · Principle</div><h4 className="p-title">{p.t}</h4><p className="p-text">{p.p}</p></div></R>
            ))}
          </div>
        </div>
        <R d={0.2}>
          <div style={{ marginTop:72 }}>
            <div className="cta-card">
              <div className="blob" style={{ width:320, height:320, top:-60, right:-60, background:'rgba(93,219,181,0.08)', filter:'blur(70px)', position:'absolute' }} />
              <div style={{ position:'relative', zIndex:2 }}><h2 className="cta-t">Ready to begin?</h2><p className="cta-p">For clinicians, researchers, and bioinformaticians who want rigorous, production-grade genomics training across single-cell, cancer, and clinical domains.</p></div>
              <div className="cta-btns"><Link href="/programs" className="btn btn-w">Explore programs →</Link><Link href="/contact" className="btn btn-glass">Get in touch</Link></div>
            </div>
          </div>
        </R>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Wave from="var(--t4)" to="var(--cream)" />
      <Dashboard />
      <Difference />
      <Focus />
      <Wave from="var(--t4)" to="var(--cream)" />
      <Philosophy />
      <Footer />
    </>
  );
}
