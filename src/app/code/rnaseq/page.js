import RnaseqCode from '@/components/RnaseqCode';
import { RNASEQ_DRAFT } from '@/data/series-flags';

export const metadata = {
  title: 'RNA-seq from scratch: copy the code | Genomics Collective',
  description: 'Code for the nine parts of RNA-seq from scratch, bulk RNA-seq from FASTQ to a differential expression table, run on a small public test set. Each part is marked when its block has run.',
  ...(RNASEQ_DRAFT ? { robots: { index: false, follow: false } } : {}),
};

export default function RnaseqCodePage() {
  return <RnaseqCode />;
}
