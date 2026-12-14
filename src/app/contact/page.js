'use client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WaitlistBlock from '@/components/WaitlistForm';
import { R, Wave } from '@/components/UI';

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="blob blob-a" /><div className="blob blob-b" /><div className="hero-refraction" /><div className="hero-dots" />
        <div className="ctn"><div className="ph-inner">
          <R><span className="eyebrow eyebrow-jade eyebrow-pill">Waitlist</span></R>
          <R d={0.08}><h1 className="ph-title">Join the waitlist.</h1></R>
          <R d={0.14}><p className="ph-copy">The first course takes a germline exome from FASTQ to clinical report. It is not open yet. Leave your email and we will write to you when it is.</p></R>
        </div></div>
      </section>
      <Wave from="var(--t4)" to="var(--cream)" />

      <section className="sec sec-cream">
        <div className="ctn">
          <R>
            <WaitlistBlock />
          </R>
        </div>
      </section>
      <Footer />
    </>
  );
}
