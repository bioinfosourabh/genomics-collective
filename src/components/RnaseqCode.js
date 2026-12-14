'use client';
import { useState, useRef, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WaitlistBlock from '@/components/WaitlistForm';
import { R, Wave } from '@/components/UI';
import {
  RNASEQ_PARTS, RNASEQ_NINE, RNASEQ_LIMITS, RNASEQ_TEST_DATA, RNASEQ_DRAFT, RNASEQ_DRAFT_LINE,
  hasRun, statusText, toolsText, partLabel, PENDING_COMMAND,
} from '@/data/rnaseq';

const LEDE = 'Nine parts from raw reads to a table of differential expression and a report of what was tested. Each part has one block to copy, the number to check and the fault that check can catch.';
/* "Parts 1 to 4 are bash and parts 5 to 9 are R", worked out from the data file. */
function languageRuns() {
  const runs = [];
  for (const p of RNASEQ_NINE) {
    const last = runs[runs.length - 1];
    if (last && last.language === p.language) last.to = p.part;
    else runs.push({ language: p.language, from: p.part, to: p.part });
  }
  return runs.map((r) => `${r.from === r.to ? `part ${r.from} is` : `parts ${r.from} to ${r.to} are`} ${r.language}`);
}
const RUNS = languageRuns();
const ORDER_NOTE = 'The parts run in order, in one folder.'
  + (RUNS.length > 1 ? ` ${RUNS.join(' and ').replace(/^p/, 'P')}, so each part is copied on its own.` : '');
const DISCLAIMER = 'Educational material on public test data. Any cut-off used in these blocks is an exercise value, not a standard.';

function selectNode(node) {
  if (!node) return;
  const range = document.createRange();
  range.selectNodeContents(node);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
}

export default function RnaseqCode() {
  const [flash, setFlash] = useState({});        // button key -> temporary label
  const [announce, setAnnounce] = useState('');  // text for the live region
  const timers = useRef({});

  useEffect(() => () => Object.values(timers.current).forEach(clearTimeout), []);

  const flashLabel = (key, label) => {
    setFlash((f) => ({ ...f, [key]: label }));
    clearTimeout(timers.current[key]);
    timers.current[key] = setTimeout(() => setFlash((f) => ({ ...f, [key]: undefined })), 2000);
  };

  async function copyPart(p) {
    try {
      await navigator.clipboard.writeText(p.command);
      flashLabel(p.part, 'Copied');
      setAnnounce(`Copied part ${p.part}`);
    } catch (err) {
      selectNode(document.getElementById(`cmd-${p.part}`));
      flashLabel(p.part, 'Selected');
      setAnnounce('Copy was blocked. The code is selected; copy it with your keyboard.');
    }
  }

  const td = RNASEQ_TEST_DATA;

  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="blob blob-a" /><div className="blob blob-b" /><div className="hero-refraction" /><div className="hero-dots" />
        <div className="ctn"><div className="ph-inner">
          {RNASEQ_DRAFT && <p className="code-draft" id="draft-line" role="note">{RNASEQ_DRAFT_LINE}</p>}
          <R><span className="eyebrow eyebrow-jade eyebrow-pill">Copy the code</span></R>
          <R d={0.08}><h1 className="ph-title">RNA-seq from scratch</h1></R>
          <R d={0.14}>
            <p className="ph-copy">{LEDE}</p>
            <p className="code-intro-note ph-copy">{ORDER_NOTE}</p>
            {RNASEQ_LIMITS && <p className="code-notice" id="limits">{RNASEQ_LIMITS}</p>}
          </R>
          <p className="vh" id="copy-status" role="status" aria-live="polite">{announce}</p>
        </div></div>
      </section>
      <Wave from="var(--t4)" to="var(--cream)" />

      <section className="sec sec-cream">
        <div className="ctn">
          <nav className="code-nav" aria-label="Parts">
            {RNASEQ_PARTS.map((p) => (
              <a key={p.part} href={`#part-${p.part}`} className="chip chip-light">{partLabel(p)}</a>
            ))}
          </nav>

          {td.source && (
            <p className="form-note code-testdata" id="test-data">
              Test data: <span className="code-inline">{td.source}</span>
              {td.branch && <>, branch <span className="code-inline">{td.branch}</span></>}
              {td.commit && <>, commit <span className="code-inline">{td.commit}</span></>}
              {td.licence && <>. Licence: {td.licence}</>}
              {td.reads && <>. Reads: {td.reads}</>}.
            </p>
          )}

          <div className="code-parts">
            {RNASEQ_PARTS.map((p) => {
              const run = hasRun(p);
              const tools = toolsText(p);
              const pending = p.command === '';
              return (
                <section key={p.part} className="track code-part" id={`part-${p.part}`} aria-labelledby={`part-${p.part}-title`} data-status={run ? 'run' : 'not-yet-run'}>
                  <div className="code-part-head">
                    <div>
                      <div className="track-id">{partLabel(p)}</div>
                      <h2 className="track-title" id={`part-${p.part}-title`}>{p.title}</h2>
                    </div>
                    <span className={`chip ${run ? 'chip-teal' : 'chip-light'} code-status`}>{statusText(p)}</span>
                  </div>
                  {run && tools && <p className="form-note code-tools">Tool versions: {tools}</p>}
                  <div className="code-panel">
                    <div className="code-bar">
                      <span>{p.language}</span>
                      {!pending && (
                        <button className="code-copy" type="button" onClick={() => copyPart(p)} aria-label={`Copy the code for part ${p.part}`}>{flash[p.part] || 'Copy'}</button>
                      )}
                    </div>
                    {pending ? (
                      <pre className="code-pending"><code id={`cmd-${p.part}`} data-pending="true">{PENDING_COMMAND}</code></pre>
                    ) : (
                      <pre tabIndex={0} aria-label={`Code for part ${p.part}`}><code id={`cmd-${p.part}`}>{p.command}</code></pre>
                    )}
                  </div>
                  {p.expected_output !== '' && (
                    <div className="code-panel code-output">
                      <div className="code-bar"><span>Expected output</span></div>
                      <pre tabIndex={0} aria-label={`Expected output for part ${p.part}`}><code id={`out-${p.part}`}>{p.expected_output}</code></pre>
                    </div>
                  )}
                  {p.note !== '' && <p className="form-note code-caption" id={`note-${p.part}`}>{p.note}</p>}
                  {p.repo_path !== '' && (
                    <p className="form-note">Repository file: <span className="code-inline" id={`repo-${p.part}`}>{p.repo_path}</span></p>
                  )}
                  {(p.check || p.breaks_when || p.cannot_catch) && (
                    <dl className="code-checks code-checks-long">
                      {p.check && <div className="track-build"><dt className="track-build-l">Check</dt><dd className="track-build-v">{p.check}</dd></div>}
                      {p.breaks_when && <div className="track-build code-break"><dt className="track-build-l">{p.cannot_catch ? 'Breaks when' : 'Breaks when, and what this check cannot catch'}</dt><dd className="track-build-v">{p.breaks_when}</dd></div>}
                      {p.cannot_catch && <div className="track-build"><dt className="track-build-l">Cannot catch</dt><dd className="track-build-v">{p.cannot_catch}</dd></div>}
                    </dl>
                  )}
                </section>
              );
            })}
          </div>

          <p className="form-note code-disclaimer">{DISCLAIMER}</p>
        </div>
      </section>

      <section className="sec sec-warm">
        <div className="ctn">
          <R><WaitlistBlock /></R>
        </div>
      </section>
      <Footer />
    </>
  );
}
