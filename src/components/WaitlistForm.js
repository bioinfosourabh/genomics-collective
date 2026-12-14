'use client';
import { useState, useRef, useId, useEffect } from 'react';
import Link from 'next/link';

/* Both values are read at build time. See .env.example. */
/* Default: this site's own route, which stores each sign-up in the waitlist form's sheet. */
const ENDPOINT = (process.env.NEXT_PUBLIC_WAITLIST_ENDPOINT || '/api/waitlist').trim();
const CONTACT_EMAIL = (process.env.NEXT_PUBLIC_CONTACT_EMAIL || '').trim();

const LINKEDIN_URL = 'https://www.linkedin.com/company/genomics-collective';
const CONSENT_LINE = 'We will email you about Genomics Collective courses. Unsubscribe any time.';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TIMEOUT_MS = 15000;

const ROLES = ['Student', 'Researcher', 'Bioinformatician', 'Clinician', 'Laboratory scientist', 'Other'];
const INTERESTS = [
  'Germline exome',
  'RNA-seq',
  'Single-cell analysis',
  'A workshop for my team',
  'Not sure yet',
];

const EMPTY = { name: '', email: '', role: '', country: '', interest: '', consent: false, website: '' };

function mailtoHref(form) {
  const body = [
    'Please add me to the Genomics Collective waitlist.',
    '',
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    `Role: ${form.role}`,
    `Country: ${form.country.trim()}`,
    `Interest: ${form.interest}`,
    '',
    'I agree to receive emails about Genomics Collective courses.',
  ].join('\n');
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Waitlist sign-up')}&body=${encodeURIComponent(body)}`;
}

/* The form: idle -> sending -> success | failure.
   Success is shown only after the endpoint answers with a 2xx status. */
function WaitlistForm() {
  const uid = useId();
  const id = (name) => `${uid}-${name}`;
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const emailRef = useRef(null);
  const consentRef = useRef(null);
  const successRef = useRef(null);

  /* Move focus to the confirmation once it is on screen. */
  useEffect(() => { if (status === 'success') successRef.current?.focus(); }, [status]);

  const set = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  /* Nothing can be sent and there is no address to offer: say so, with no form to fill in. */
  if (!ENDPOINT && !CONTACT_EMAIL) {
    return (
      <div className="fail-msg" role="status" data-waitlist-state="closed">
        <strong>Sign-ups are not open yet.</strong>
        <p>The form on this page is not connected, so nothing can be sent from here. Announcements go out on <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>.</p>
      </div>
    );
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (status === 'sending') return;

    const next = {};
    if (!EMAIL_RE.test(form.email.trim())) next.email = 'Enter an email address, for example name@example.org.';
    if (!form.consent) next.consent = 'Tick the box to agree before joining.';
    setErrors(next);
    if (next.email) { emailRef.current?.focus(); return; }
    if (next.consent) { consentRef.current?.focus(); return; }

    if (!ENDPOINT) { setStatus('failure'); return; }

    setStatus('sending');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          role: form.role,
          country: form.country.trim(),
          interest: form.interest,
          consent: form.consent,
          website: form.website, /* honeypot: people leave it empty */
        }),
        signal: controller.signal,
      });
      if (res.ok) {
        setStatus('success');
      } else {
        setStatus('failure');
      }
    } catch (err) {
      setStatus('failure');
    } finally {
      clearTimeout(timer);
    }
  }

  const sending = status === 'sending';

  return (
    <div className="waitlist" data-waitlist-state={status}>
      {status !== 'success' && (
        <form className="form-grid" onSubmit={onSubmit} noValidate aria-label="Join the waitlist">
          <div className="form-field">
            <label className="form-label" htmlFor={id('name')}>Name <span className="form-opt">(optional)</span></label>
            <input className="form-input" id={id('name')} name="name" type="text" autoComplete="name" value={form.name} onChange={set('name')} />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor={id('email')}>Email</label>
            <input className="form-input" id={id('email')} name="email" type="email" autoComplete="email" inputMode="email" required
              ref={emailRef} value={form.email} onChange={set('email')}
              aria-invalid={errors.email ? 'true' : undefined} aria-describedby={errors.email ? id('email-err') : undefined} />
            {errors.email && <p className="form-error" id={id('email-err')}>{errors.email}</p>}
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor={id('role')}>Role <span className="form-opt">(optional)</span></label>
            <select className="form-input" id={id('role')} name="role" value={form.role} onChange={set('role')}>
              <option value="">Choose one</option>
              {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor={id('country')}>Country <span className="form-opt">(optional)</span></label>
            <input className="form-input" id={id('country')} name="country" type="text" autoComplete="country-name" value={form.country} onChange={set('country')} />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor={id('interest')}>Interest <span className="form-opt">(optional)</span></label>
            <select className="form-input" id={id('interest')} name="interest" value={form.interest} onChange={set('interest')}>
              <option value="">Choose one</option>
              {INTERESTS.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          {/* Honeypot. Hidden from people and from assistive technology; sent with the payload so the endpoint can drop filled-in submissions. */}
          <div className="form-hp" aria-hidden="true">
            <label htmlFor={id('website')}>Leave this field empty</label>
            <input id={id('website')} name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
          </div>

          <div className="form-field">
            <p className="form-note" id={id('consent-note')}>{CONSENT_LINE}</p>
            <label className="form-check" htmlFor={id('consent')}>
              <input id={id('consent')} name="consent" type="checkbox" required ref={consentRef} checked={form.consent} onChange={set('consent')}
                aria-invalid={errors.consent ? 'true' : undefined}
                aria-describedby={errors.consent ? `${id('consent-note')} ${id('consent-err')}` : id('consent-note')} />
              <span>I agree to receive these emails.</span>
            </label>
            {errors.consent && <p className="form-error" id={id('consent-err')}>{errors.consent}</p>}
          </div>

          <button className="btn btn-teal" type="submit" style={{ width: '100%' }} disabled={sending} aria-disabled={sending}>
            {sending ? 'Sending' : 'Join the waitlist'}
          </button>
        </form>
      )}

      {/* One live region for every state, so screen readers hear the result. */}
      <div className="form-status" role="status" aria-live="polite">
        {sending && <p className="form-note">Sending your details.</p>}
        {status === 'success' && (
          <div className="success-msg" ref={successRef} tabIndex={-1}>
            <h3>You are on the waitlist.</h3>
            <p>{CONSENT_LINE}</p>
          </div>
        )}
        {status === 'failure' && (
          <div className="fail-msg">
            <strong>Your sign-up did not go through.</strong>
            {CONTACT_EMAIL ? (
              <p>We could not confirm that your details were received. To join the waitlist, email <a href={mailtoHref(form)}>{CONTACT_EMAIL}</a> and we will add you.</p>
            ) : (
              <p>We could not confirm that your details were received. Please try again later.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* The form with its explanation beside it. Used on the home page, /contact and /code/exome. */
export default function WaitlistBlock({ heading = 'Hear when the first course opens.' }) {
  return (
    <div className="contact-grid" id="waitlist">
      <div className="contact-info">
        <span className="eyebrow eyebrow-teal">Waitlist</span>
        <h2 className="contact-t">{heading}</h2>
        <p className="contact-p">The first course is germline exome analysis, from FASTQ to clinical report. Leave your email and we will write to you when it opens.</p>
        <div className="info-list">
          <div className="info-item">
            <div className="info-label">First course</div>
            <div className="info-val">Germline exome in nine stages, practitioner-taught in live sessions.</div>
          </div>
          <div className="info-item">
            <div className="info-label">Data</div>
            <div className="info-val">Public test data only: nf-core test datasets now, Genome in a Bottle samples planned. No patient data.</div>
          </div>
          <div className="info-item">
            <div className="info-label">What we send</div>
            <div className="info-val">Emails about Genomics Collective courses, and nothing else.</div>
          </div>
          <div className="info-item">
            <div className="info-label">In the meantime</div>
            <div className="info-val">The commands for the nine stages go on the <Link href="/code/exome" className="text-link">copy-the-code page</Link> as each one is verified. Updates are on <a href={LINKEDIN_URL} className="text-link" target="_blank" rel="noopener noreferrer">LinkedIn</a>.</div>
          </div>
        </div>
      </div>
      <div className="form-box">
        <WaitlistForm />
      </div>
    </div>
  );
}
