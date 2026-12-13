import './globals.css';
export const metadata = {
  title: 'Genomics Collective — From Sequence to Insight',
  description: 'Genomics Collective teaches computational genomics through live cohorts and workshops. First course: germline exome, from FASTQ to clinical report, taught on public test data.',
  keywords: ['genomics', 'bioinformatics', 'scRNA-seq', 'spatial transcriptomics', 'cancer genomics', 'metagenomics', 'clinical genomics', 'WES', 'WGS', 'variant interpretation', 'NGS training'],
};
export default function RootLayout({ children }) {
  return (
    <html lang="en"><body><div className="grain" />{children}</body></html>
  );
}
