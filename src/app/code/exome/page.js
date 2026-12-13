import ExomeCode from '@/components/ExomeCode';

export const metadata = {
  title: 'Exome from scratch: copy the code | Genomics Collective',
  description: 'Commands for the nine parts of Exome from scratch, germline exome analysis from FASTQ to the limitations table of a report. Each part is marked when its command has run on public test data.',
};

export default function ExomeCodePage() {
  return <ExomeCode />;
}
