'use client';
import { useState, useRef, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WaitlistBlock from '@/components/WaitlistForm';
import { R, Wave } from '@/components/UI';
import { EXOME_PARTS, NINE, hasRun, statusText, toolsText, partLabel, PENDING_COMMAND } from '@/data/exome';

const VERIFY_NOTE = 'Commands are being verified on public test data; each part is marked when it has run.';
const LEDE = 'Nine steps from raw reads to the limitations table of a clinical report. Each part has one command to copy, one number to check and the usual way it goes wrong.';
const DISCLAIMER = 'Educational material on public test data. Thresholds are common starting points; validate against your own laboratory’s policy.';

/* "Copy all nine" copies the nine stages; a setup part (part 0) has its own Copy button. */
const READY = NINE.filter((p) => p.command !== '');
const HAS_SETUP = EXOME_PARTS.some((p) => p.part === 0 && p.command !== '');

function selectNode(node) {
  if (!node) return;
  const range = document.createRange();
  range.selectNodeContents(node);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
}

/* Every part that has a command, in order, each under a comment line with its title. */
const allText = () => READY.map((p) => `# Part ${p.part}: ${p.title}\n${p.command}`).join('\n\n') + '\n';

export default function ExomeCode() {
  const [flash, setFlash] = useState({});        // button key -> temporary label
  const [announce, setAnnounce] = useState('');  // text for the live region
  const [allShown, setAllShown] = useState(false);
  const allRef = useRef(null);
  const timers = useRef({});

  useEffect(() => () => Object.values(timers.current).forEach(clearTimeout), []);
  useEffect(() => { if (allShown) selectNode(allRef.current); }, [allShown]);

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
      setAnnounce('Copy was blocked. The command is selected; copy it with your keyboard.');
    }
  }

  async function copyAll() {
    try {
      await navigator.clipboard.writeText(allText());
      flashLabel('all', 'Copied');
      setAnnounce('Copied all parts that have a command');
    } catch (err) {
      setAllShown(true);
      selectNode(allRef.current);
      flashLabel('all', 'Selected');
      setAnnounce('Copy was blocked. The commands are selected; copy them with your keyboard.');
    }
  }

  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="blob blob-a" /><div className="blob blob-b" /><div className="hero-refraction" /><div className="hero-dots" />
        <div className="ctn"><div className="ph-inner">
          <R><span className="eyebrow eyebrow-jade eyebrow-pill">Copy the code</span></R>
          <R d={0.08}><h1 className="ph-title">Exome from scratch</h1></R>
          <R d={0.14}>
            <p className="ph-copy">{LEDE}</p>
            <p className="code-notice">{VERIFY_NOTE}</p>
            <button className="btn btn-w" type="button" id="copy-all" onClick={copyAll} disabled={READY.length === 0}
              aria-describedby={READY.length === 0 ? 'copy-all-note' : undefined}>{flash.all || 'Copy all nine'}</button>
            {READY.length === 0 && <p className="code-intro-note ph-copy" id="copy-all-note">Nothing to copy yet: no command has been published.</p>}
            {READY.length > 0 && HAS_SETUP && <p className="code-intro-note ph-copy">Copies parts 1 to 9. Run the setup part first: it downloads the public test data.</p>}
            {allShown && (
              <div className="code-panel code-all"><pre tabIndex={0} aria-label="All commands"><code ref={allRef} id="all-code">{allText()}</code></pre></div>
            )}
          </R>
          <p className="vh" id="copy-status" role="status" aria-live="polite">{announce}</p>
        </div></div>
      </section>
      <Wave from="var(--t4)" to="var(--cream)" />

      <section className="sec sec-cream">
        <div className="ctn">
          <nav className="code-nav" aria-label="Parts">
            {EXOME_PARTS.map((p) => (
              <a key={p.part} href={`#part-${p.part}`} className="chip chip-light">{partLabel(p)}</a>
            ))}
          </nav>

          <div className="code-parts">
            {EXOME_PARTS.map((p) => {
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
                      <span>bash</span>
                      {!pending && (
                        <button className="code-copy" type="button" onClick={() => copyPart(p)} aria-label={`Copy the command for part ${p.part}`}>{flash[p.part] || 'Copy'}</button>
                      )}
                    </div>
                    {pending ? (
                      <pre className="code-pending"><code id={`cmd-${p.part}`} data-pending="true">{PENDING_COMMAND}</code></pre>
                    ) : (
                      <pre tabIndex={0} aria-label={`Command for part ${p.part}`}><code id={`cmd-${p.part}`}>{p.command}</code></pre>
                    )}
                  </div>
                  {p.expected_output !== '' && (
                    <div className="code-panel code-output">
                      <div className="code-bar"><span>Expected output</span></div>
                      <pre tabIndex={0} aria-label={`Expected output for part ${p.part}`}><code id={`out-${p.part}`}>{p.expected_output}</code></pre>
                    </div>
                  )}
                  {p.repo_path !== '' && (
                    <p className="form-note">Repository file: <span className="code-inline" id={`repo-${p.part}`}>{p.repo_path}</span></p>
                  )}
                  {(p.check || p.breaks_when || p.cannot_catch) && (
                    <dl className="code-checks">
                      {p.check && <div className="track-build"><dt className="track-build-l">Check</dt><dd className="track-build-v">{p.check}</dd></div>}
                      {p.breaks_when && <div className="track-build code-break"><dt className="track-build-l">Breaks when</dt><dd className="track-build-v">{p.breaks_when}</dd></div>}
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
