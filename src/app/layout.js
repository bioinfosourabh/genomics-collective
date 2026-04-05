import './globals.css';
export const metadata = {
  title: 'Genomics Collective — From Sequence to Insight',
  description: 'Advanced genomics and bioinformatics training: single-cell RNA-seq, spatial transcriptomics, cancer genomics, metagenomics, clinical interpretation. Built on real clinical datasets and production pipelines.',
  keywords: ['genomics', 'bioinformatics', 'scRNA-seq', 'spatial transcriptomics', 'cancer genomics', 'metagenomics', 'clinical genomics', 'WES', 'WGS', 'variant interpretation', 'NGS training'],
};
export default function RootLayout({ children }) {
  return (
    <html lang="en"><body><div className="grain" />{children}</body></html>
  );
}
