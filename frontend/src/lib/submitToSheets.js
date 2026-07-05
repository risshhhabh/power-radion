// Submits any form payload to a Google Apps Script Web App that appends the row
// to a Google Sheet. The deployment URL is provided via REACT_APP_SHEETS_URL
// in frontend/.env (never commit it directly to code).
//
// The Apps Script script this talks to expects a POST body of the form:
//   { formType: 'lead' | 'contact' | 'referral' | 'newsletter', ...fields }
// and returns { ok: true } on success.
//
// We do NOT block form success on a failed sheet write — the user's
// submission still shows the success card. Failures are logged silently.

const SHEETS_URL = process.env.REACT_APP_SHEETS_URL;

export async function submitToSheets(formType, data) {
  if (!SHEETS_URL) {
    // Not yet configured — no-op. Form still shows success to the user.
    // eslint-disable-next-line no-console
    console.info('[submitToSheets] REACT_APP_SHEETS_URL not set — skipping.', formType);
    return { ok: false, reason: 'not-configured' };
  }

  const payload = {
    formType,
    submittedAt: new Date().toISOString(),
    userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
    referrer: typeof document !== 'undefined' ? document.referrer : '',
    ...data,
  };

  try {
    // Google Apps Script requires 'text/plain' body to avoid a CORS preflight
    // (Apps Script does not respond to OPTIONS). This still delivers a JSON string.
    const res = await fetch(SHEETS_URL, {
      method: 'POST',
      mode: 'no-cors', // Apps Script returns opaque response — that's fine
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });
    return { ok: true, res };
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('[submitToSheets] error', err);
    return { ok: false, error: err };
  }
}
