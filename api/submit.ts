// POST /api/submit — quote and tender forms (owner checklist items 13–15).
//
// Emails each submission, with its attachments, to the official address.
// Runs as a Vercel Function in production and is mounted by server.ts in dev.
//
// Environment (Vercel → Settings → Environment Variables):
//   RESEND_API_KEY  required to send; without it the endpoint answers 503 and
//                   the page still opens WhatsApp with the same answers.
//   FORM_FROM       sender, on a domain verified in Resend (adds SPF + DKIM),
//                   default "Around Global <forms@aroundglobal.co>"
//   FORM_TO         recipient, default info@aroundglobal.co
//
// Spam protection without Google: a hidden honeypot field plus a per-IP limit.

type Req = {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
};
type Res = {
  status: (code: number) => Res;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
};

type Attachment = { name: string; type: string; data: string };
type Payload = {
  kind?: string;
  lang?: string;
  page?: string;
  utm?: Record<string, string>;
  fields?: Record<string, string>;
  files?: Attachment[];
  website?: string; // honeypot: real visitors never fill it
};

const ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];
const MAX_FILES = 5;
const MAX_TOTAL_BYTES = 3 * 1024 * 1024; // keeps the request under Vercel's 4.5 MB body limit
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

const FIELD_LABELS: Record<string, string> = {
  name: 'الاسم / Name',
  company: 'الجهة / Organisation',
  whatsapp: 'واتساب / WhatsApp',
  email: 'البريد / Email',
  country: 'البلد / Country',
  service: 'نوع الخدمة / Service',
  product: 'وصف المنتج / Product',
  quantity: 'الكمية أو الميزانية / Quantity or budget',
  tenderRef: 'رقم أو اسم المناقصة / Tender reference',
  deadline: 'آخر موعد / Deadline',
  notes: 'ملاحظات / Notes',
};

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function clientIp(req: Req): string {
  const fwd = req.headers['x-forwarded-for'];
  const first = (Array.isArray(fwd) ? fwd[0] : fwd || '').split(',')[0].trim();
  return first || req.socket?.remoteAddress || 'unknown';
}

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export default async function handler(req: Req, res: Res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method' });

  let body: Payload;
  try {
    body = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body) as Payload;
  } catch {
    return res.status(400).json({ ok: false, error: 'json' });
  }
  if (!body || typeof body !== 'object') return res.status(400).json({ ok: false, error: 'json' });

  // Bots fill every field; pretend success so they do not retry.
  if (body.website) return res.status(200).json({ ok: true });
  if (rateLimited(clientIp(req))) return res.status(429).json({ ok: false, error: 'rate' });

  const kind = body.kind === 'tender' ? 'tender' : body.kind === 'quote' ? 'quote' : null;
  if (!kind) return res.status(400).json({ ok: false, error: 'kind' });

  const fields: Record<string, string> = {};
  for (const [key, value] of Object.entries(body.fields || {})) {
    if (key in FIELD_LABELS && typeof value === 'string' && value.trim()) fields[key] = value.trim().slice(0, 2000);
  }
  if (!fields.name || !fields.whatsapp) return res.status(400).json({ ok: false, error: 'required' });

  const files = Array.isArray(body.files) ? body.files.slice(0, MAX_FILES) : [];
  let total = 0;
  for (const f of files) {
    if (!f || typeof f.data !== 'string' || !ALLOWED_TYPES.includes(f.type)) {
      return res.status(400).json({ ok: false, error: 'file_type' });
    }
    total += Math.floor((f.data.length * 3) / 4);
  }
  if (total > MAX_TOTAL_BYTES) return res.status(413).json({ ok: false, error: 'file_size' });
  if (kind === 'tender' && files.length === 0) return res.status(400).json({ ok: false, error: 'file_required' });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return res.status(503).json({ ok: false, error: 'email_not_configured' });

  const title = kind === 'tender' ? 'كراسة شروط مناقصة جديدة / New tender submission' : 'طلب عرض سعر جديد / New quote request';
  const utm = body.utm && typeof body.utm === 'object' ? body.utm : {};
  const rows = Object.entries(fields)
    .map(([k, v]) => `<tr><td style="padding:6px 10px;color:#555">${FIELD_LABELS[k]}</td><td style="padding:6px 10px"><b>${escapeHtml(v)}</b></td></tr>`)
    .join('');
  const meta = [
    `Page: ${escapeHtml(String(body.page || ''))}`,
    `Lang: ${escapeHtml(String(body.lang || ''))}`,
    `UTM: ${escapeHtml(Object.values(utm).filter((v) => typeof v === 'string').join(' / ') || '—')}`,
    `Files: ${files.length}`,
  ].join('<br>');
  const html = `<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif"><h2>${title}</h2><table>${rows}</table><p style="color:#777;font-size:12px" dir="ltr">${meta}</p></div>`;

  const send = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.FORM_FROM || 'Around Global <forms@aroundglobal.co>',
      to: [process.env.FORM_TO || 'info@aroundglobal.co'],
      ...(fields.email ? { reply_to: fields.email } : {}),
      subject: `${title} — ${fields.name}`,
      html,
      attachments: files.map((f) => ({ filename: String(f.name || 'file').slice(0, 120), content: f.data })),
    }),
  });
  if (!send.ok) return res.status(502).json({ ok: false, error: 'email_failed' });
  return res.status(200).json({ ok: true });
}
