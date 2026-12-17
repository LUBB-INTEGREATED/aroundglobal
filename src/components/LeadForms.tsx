// Quote form (owner item 13), tender form (item 14) and the quote-form sheet
// opened from the phone bottom bar and other buttons (item 65).
//
// Both forms POST to /api/submit, which emails the answers and files to
// info@aroundglobal.co. The quote form then opens WhatsApp with the same answers.
import React, { useEffect, useId, useState } from 'react';
import { CheckCircle2, FileUp, Loader2, MessageCircle, X } from 'lucide-react';
import { CONTACT } from '../data/assets.ts';
import { FULL_SERVICES } from '../data/services.ts';
import { COUNTRIES, COUNTRY_GROUPS, type CountryGroup } from '../content/countries.ts';
import { getUtm, track, withSourceLine } from '../lib/analytics.ts';

type Lang = 'ar' | 'en';

const MAX_TOTAL_BYTES = 3 * 1024 * 1024;
const ACCEPT = 'application/pdf,image/jpeg,image/png,image/webp';

const inputCls =
  'w-full px-4 py-3 min-h-12 rounded-2xl bg-white border border-hair focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15 text-base text-navy placeholder:text-meta';

function Field(props: { label: string; required?: boolean; children: React.ReactNode; hint?: string }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-semibold text-navy">
        {props.label}
        {props.required && <span className="text-risk"> *</span>}
      </span>
      {props.children}
      {props.hint && <span className="block text-xs text-meta">{props.hint}</span>}
    </label>
  );
}

function CountrySelect({ lang, value, onChange }: { lang: Lang; value: string; onChange: (v: string) => void }) {
  const groups = Object.keys(COUNTRY_GROUPS) as CountryGroup[];
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className={inputCls}>
      <option value="">{lang === 'ar' ? 'اختر البلد' : 'Choose country'}</option>
      {groups.map((g) => (
        <optgroup key={g} label={COUNTRY_GROUPS[g][lang]}>
          {COUNTRIES.filter((c) => c.group === g).map((c) => (
            <option key={c.slug} value={c[lang]}>
              {c[lang]}
            </option>
          ))}
        </optgroup>
      ))}
      <option value={lang === 'ar' ? 'بلد آخر' : 'Other country'}>{lang === 'ar' ? 'بلد آخر' : 'Other country'}</option>
    </select>
  );
}

function FilePicker(props: { lang: Lang; files: File[]; onChange: (f: File[]) => void; required?: boolean; label: string }) {
  const id = useId();
  const total = props.files.reduce((s, f) => s + f.size, 0);
  const isAr = props.lang === 'ar';
  return (
    <div className="space-y-1.5">
      <span className="text-sm font-semibold text-navy">
        {props.label}
        {props.required && <span className="text-risk"> *</span>}
      </span>
      <label
        htmlFor={id}
        className="flex items-center justify-center gap-2 min-h-12 px-4 py-3 rounded-2xl border border-dashed border-edge bg-fog text-navy text-sm font-semibold cursor-pointer hover:bg-hair hover:border-navy transition-colors"
      >
        <FileUp className="w-4 h-4 shrink-0" />
        <span>
          {props.files.length
            ? isAr
              ? `${props.files.length} ملف مختار`
              : `${props.files.length} file(s) selected`
            : isAr
              ? 'اختر ملف PDF أو صورة'
              : 'Choose a PDF or image'}
        </span>
      </label>
      <input
        id={id}
        type="file"
        multiple
        accept={ACCEPT}
        className="sr-only"
        onChange={(e) => props.onChange(Array.from(e.target.files || []).slice(0, 5))}
      />
      {props.files.length > 0 && (
        <ul className="text-xs text-ink space-y-0.5">
          {props.files.map((f) => (
            <li key={f.name} dir="auto">
              {f.name} · {Math.max(1, Math.round(f.size / 1024))} KB
            </li>
          ))}
        </ul>
      )}
      <span className={`block text-xs ${total > MAX_TOTAL_BYTES ? 'text-risk font-semibold' : 'text-meta'}`}>
        {isAr ? 'حتى 5 ملفات، المجموع أقل من 3 ميغابايت.' : 'Up to 5 files, under 3 MB in total.'}
      </span>
    </div>
  );
}

function readAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(',')[1] || '');
    r.onerror = () => reject(r.error);
    r.readAsDataURL(file);
  });
}

async function submitLead(kind: 'quote' | 'tender', lang: Lang, fields: Record<string, string>, files: File[], honeypot: string) {
  const encoded = await Promise.all(
    files.map(async (f) => ({ name: f.name, type: f.type, data: await readAsBase64(f) })),
  );
  const res = await fetch('/api/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      kind,
      lang,
      page: window.location.pathname,
      utm: getUtm(),
      fields,
      files: encoded,
      website: honeypot,
    }),
  });
  return res.ok;
}

function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
      <label>
        Website
        <input type="text" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Quote form                                                          */
/* ------------------------------------------------------------------ */

export function QuoteForm({ lang, defaultService = '' }: { lang: Lang; defaultService?: string }) {
  const isAr = lang === 'ar';
  const [f, setF] = useState({ name: '', whatsapp: '', country: '', service: defaultService, product: '', quantity: '' });
  const [files, setFiles] = useState<File[]>([]);
  const [honeypot, setHoneypot] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const set = (k: keyof typeof f) => (v: string) => setF((s) => ({ ...s, [k]: v }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!f.name.trim() || !f.whatsapp.trim()) {
      setError(isAr ? 'اكتب اسمك ورقم الواتساب.' : 'Please add your name and WhatsApp number.');
      return;
    }
    if (files.reduce((s, x) => s + x.size, 0) > MAX_TOTAL_BYTES) {
      setError(isAr ? 'حجم الملفات أكبر من 3 ميغابايت.' : 'Files are larger than 3 MB.');
      return;
    }
    setBusy(true);
    let emailed = false;
    try {
      emailed = await submitLead('quote', lang, f, files, honeypot);
    } catch {
      emailed = false;
    }
    track('quote_form_submit', { service: f.service || '—', emailed, files: files.length });

    const lines = isAr
      ? [
          'مرحباً، أبغى عرض سعر:',
          `• الاسم: ${f.name}`,
          `• واتساب: ${f.whatsapp}`,
          f.country && `• البلد: ${f.country}`,
          f.service && `• الخدمة: ${f.service}`,
          f.product && `• المنتج: ${f.product}`,
          f.quantity && `• الكمية أو الميزانية: ${f.quantity}`,
          files.length ? (emailed ? `• أرسلت ${files.length} ملف عبر النموذج` : '• عندي صور/مخطط بأرسلها هنا') : null,
          '• المصدر: نموذج عرض السعر',
        ]
      : [
          'Hello, I would like a quote:',
          `• Name: ${f.name}`,
          `• WhatsApp: ${f.whatsapp}`,
          f.country && `• Country: ${f.country}`,
          f.service && `• Service: ${f.service}`,
          f.product && `• Product: ${f.product}`,
          f.quantity && `• Quantity or budget: ${f.quantity}`,
          files.length ? (emailed ? `• Sent ${files.length} file(s) through the form` : '• I have photos/plans to send here') : null,
          '• Source: quote form',
        ];
    const wa = `https://wa.me/${CONTACT.whatsappDigits}?text=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`;
    window.location.href = withSourceLine(wa);
    setBusy(false);
  };

  return (
    <form onSubmit={onSubmit} className="relative space-y-4" noValidate>
      <Honeypot value={honeypot} onChange={setHoneypot} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label={isAr ? 'الاسم' : 'Name'} required>
          <input className={inputCls} value={f.name} onChange={(e) => set('name')(e.target.value)} autoComplete="name" />
        </Field>
        <Field label={isAr ? 'رقم الواتساب' : 'WhatsApp number'} required>
          <input
            className={inputCls}
            value={f.whatsapp}
            onChange={(e) => set('whatsapp')(e.target.value)}
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            placeholder="+966 5x xxx xxxx"
          />
        </Field>
        <Field label={isAr ? 'البلد' : 'Country'}>
          <CountrySelect lang={lang} value={f.country} onChange={set('country')} />
        </Field>
        <Field label={isAr ? 'نوع الخدمة' : 'Service'}>
          <select className={inputCls} value={f.service} onChange={(e) => set('service')(e.target.value)}>
            <option value="">{isAr ? 'اختر الخدمة' : 'Choose service'}</option>
            {FULL_SERVICES.map((s) => (
              <option key={s.slug} value={s.title[lang]}>
                {s.title[lang]}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field label={isAr ? 'وصف المنتج' : 'Product description'}>
        <textarea rows={3} className={inputCls} value={f.product} onChange={(e) => set('product')(e.target.value)} />
      </Field>
      <Field label={isAr ? 'الكمية أو الميزانية التقريبية' : 'Approximate quantity or budget'}>
        <input className={inputCls} value={f.quantity} onChange={(e) => set('quantity')(e.target.value)} />
      </Field>
      <FilePicker lang={lang} files={files} onChange={setFiles} label={isAr ? 'صورة أو مخطط (اختياري)' : 'Photo or plan (optional)'} />

      {error && <p className="text-sm font-semibold text-risk">{error}</p>}

      <button
        type="submit"
        disabled={busy}
        className="w-full min-h-12 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-action hover:bg-action-hover disabled:opacity-70 text-on-action text-base font-semibold transition-colors cursor-pointer"
      >
        {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <MessageCircle className="w-4 h-4 shrink-0" />}
        <span>{isAr ? 'أرسل الطلب وافتح واتساب' : 'Send and open WhatsApp'}</span>
      </button>
      <p className="text-xs text-meta text-center">
        {isAr ? 'تصلنا نسخة على البريد الرسمي، ونرد في نفس اليوم.' : 'A copy reaches our official email. We reply the same day.'}
      </p>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Tender form                                                         */
/* ------------------------------------------------------------------ */

export function TenderForm({ lang }: { lang: Lang }) {
  const isAr = lang === 'ar';
  const [f, setF] = useState({ company: '', name: '', whatsapp: '', email: '', country: '', tenderRef: '', deadline: '', notes: '' });
  const [files, setFiles] = useState<File[]>([]);
  const [honeypot, setHoneypot] = useState('');
  const [state, setState] = useState<'idle' | 'busy' | 'sent' | 'failed'>('idle');
  const [error, setError] = useState('');
  const set = (k: keyof typeof f) => (v: string) => setF((s) => ({ ...s, [k]: v }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!f.company.trim() || !f.name.trim() || !f.whatsapp.trim()) {
      setError(isAr ? 'اكتب اسم الجهة واسمك ورقم الواتساب.' : 'Please add organisation, name and WhatsApp number.');
      return;
    }
    if (files.length === 0) {
      setError(isAr ? 'أرفق كراسة الشروط (PDF) أو صورها.' : 'Attach the tender documents (PDF) or photos.');
      return;
    }
    if (files.reduce((s, x) => s + x.size, 0) > MAX_TOTAL_BYTES) {
      setError(isAr ? 'حجم الملفات أكبر من 3 ميغابايت. أرسلها عبر واتساب أو البريد.' : 'Files exceed 3 MB. Send them by WhatsApp or email.');
      return;
    }
    setState('busy');
    let ok = false;
    try {
      ok = await submitLead('tender', lang, f, files, honeypot);
    } catch {
      ok = false;
    }
    track('tender_upload', { files: files.length, emailed: ok });
    setState(ok ? 'sent' : 'failed');
  };

  const waHref = `https://wa.me/${CONTACT.whatsappDigits}?text=${encodeURIComponent(
    isAr
      ? `مرحباً، عندي كراسة شروط مناقصة وأبغى أرسلها${f.company ? ` (${f.company})` : ''}\n• المصدر: صفحة المناقصات`
      : `Hello, I have tender documents to send${f.company ? ` (${f.company})` : ''}\n• Source: tenders page`,
  )}`;

  if (state === 'sent') {
    return (
      <div className="rounded-2xl bg-verified-tint border border-verified/30 p-6 space-y-2 text-navy">
        <CheckCircle2 className="w-6 h-6 text-verified" />
        <p className="text-lg font-semibold">{isAr ? 'وصلتنا الكراسة.' : 'We received your documents.'}</p>
        <p className="text-base text-ink">
          {isAr ? `نراجعها ونرد عليك في نفس اليوم على ${f.whatsapp}.` : `We will review them and reply the same day on ${f.whatsapp}.`}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-4" noValidate>
      <Honeypot value={honeypot} onChange={setHoneypot} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label={isAr ? 'اسم الجهة أو الشركة' : 'Organisation or company'} required>
          <input className={inputCls} value={f.company} onChange={(e) => set('company')(e.target.value)} autoComplete="organization" />
        </Field>
        <Field label={isAr ? 'اسم المسؤول' : 'Contact name'} required>
          <input className={inputCls} value={f.name} onChange={(e) => set('name')(e.target.value)} autoComplete="name" />
        </Field>
        <Field label={isAr ? 'رقم الواتساب' : 'WhatsApp number'} required>
          <input className={inputCls} value={f.whatsapp} onChange={(e) => set('whatsapp')(e.target.value)} inputMode="tel" autoComplete="tel" dir="ltr" />
        </Field>
        <Field label={isAr ? 'البريد الإلكتروني' : 'Email'}>
          <input className={inputCls} type="email" value={f.email} onChange={(e) => set('email')(e.target.value)} autoComplete="email" dir="ltr" />
        </Field>
        <Field label={isAr ? 'البلد' : 'Country'}>
          <CountrySelect lang={lang} value={f.country} onChange={set('country')} />
        </Field>
        <Field label={isAr ? 'آخر موعد لتقديم العرض' : 'Submission deadline'}>
          <input className={inputCls} type="date" value={f.deadline} onChange={(e) => set('deadline')(e.target.value)} />
        </Field>
      </div>
      <Field label={isAr ? 'رقم أو اسم المناقصة' : 'Tender reference or title'}>
        <input className={inputCls} value={f.tenderRef} onChange={(e) => set('tenderRef')(e.target.value)} />
      </Field>
      <Field label={isAr ? 'ملاحظات' : 'Notes'}>
        <textarea rows={3} className={inputCls} value={f.notes} onChange={(e) => set('notes')(e.target.value)} />
      </Field>
      <FilePicker lang={lang} files={files} onChange={setFiles} required label={isAr ? 'كراسة الشروط (PDF) وصور' : 'Tender documents (PDF) and photos'} />

      {error && <p className="text-sm font-semibold text-risk">{error}</p>}
      {state === 'failed' && (
        <p className="text-sm font-semibold text-risk">
          {isAr
            ? `ما قدرنا نستلم الملفات الآن. أرسلها على واتساب أو على ${CONTACT.email}.`
            : `We could not receive the files right now. Send them by WhatsApp or to ${CONTACT.email}.`}
        </p>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          disabled={state === 'busy'}
          className="flex-1 min-h-12 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-action hover:bg-action-hover disabled:opacity-70 text-on-action text-base font-semibold transition-colors cursor-pointer"
        >
          {state === 'busy' ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileUp className="w-4 h-4 shrink-0" />}
          <span>{isAr ? 'أرسل كراسة الشروط' : 'Submit tender documents'}</span>
        </button>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-12 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-fog text-navy border border-hair text-base font-semibold transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-navy shrink-0" />
          <span>{isAr ? 'أو أرسلها عبر واتساب' : 'Or send by WhatsApp'}</span>
        </a>
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Quote sheet (opened from anywhere with openQuoteForm())             */
/* ------------------------------------------------------------------ */

const OPEN_EVENT = 'ag:open-quote';

export function openQuoteForm(): void {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function QuoteFormSheet({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const isAr = lang === 'ar';

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center bg-midnight/72 backdrop-blur-sm sm:p-6"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'اطلب عرض سعر' : 'Request a quote'}
    >
      <div
        className="w-full sm:max-w-[620px] max-h-[92vh] overflow-y-auto bg-white rounded-t-[28px] sm:rounded-[28px] p-5 sm:p-8 space-y-5"
        onClick={(e) => e.stopPropagation()}
        dir={isAr ? 'rtl' : 'ltr'}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-navy">{isAr ? 'اطلب عرض سعر' : 'Request a quote'}</h2>
            <p className="text-base text-ink">
              {isAr ? 'دقيقة واحدة. بعد الإرسال يفتح واتساب بإجاباتك.' : 'One minute. WhatsApp opens with your answers.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="w-11 h-11 shrink-0 rounded-full bg-fog hover:bg-hair flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5 text-navy" />
          </button>
        </div>
        <QuoteForm lang={lang} />
      </div>
    </div>
  );
}
