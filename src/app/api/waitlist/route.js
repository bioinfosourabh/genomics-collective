/* Waitlist sign-ups. The site's form posts JSON here; this route checks it and
   stores it as one response in the Google Form named in src/data/waitlist-form.json,
   so every sign-up lands in that form's response sheet. Nothing is stored on this server. */
import form from '../../../data/waitlist-form.json';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clip = (value, max) => String(value ?? '').trim().slice(0, max);

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'bad_request' }, { status: 400 });
  }

  /* Honeypot: people never fill this field in. Answer as if it worked and keep nothing. */
  if (clip(data?.website, 200) !== '') return Response.json({ ok: true });

  const email = clip(data?.email, 254);
  if (!EMAIL_RE.test(email) || data?.consent !== true) {
    return Response.json({ ok: false, error: 'invalid' }, { status: 400 });
  }
  if (!form.action || !form.fields?.email) {
    return Response.json({ ok: false, error: 'not_configured' }, { status: 503 });
  }

  const body = new URLSearchParams();
  body.set(form.fields.name, clip(data.name, 120));
  body.set(form.fields.email, email);
  body.set(form.fields.role, clip(data.role, 60));
  body.set(form.fields.country, clip(data.country, 80));
  body.set(form.fields.interest, clip(data.interest, 120));

  try {
    const res = await fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
      signal: AbortSignal.timeout(10000),
    });
    if (res.ok) return Response.json({ ok: true });
    return Response.json({ ok: false, error: 'store_failed' }, { status: 502 });
  } catch {
    return Response.json({ ok: false, error: 'store_unreachable' }, { status: 502 });
  }
}
