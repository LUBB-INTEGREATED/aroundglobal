// Floating WhatsApp button on desktop and a fixed two-button bar on phones.
// Both are chrome, so they stay navy: saffron (action) is kept for the in-page call to action.
// (owner items 65 and 18: on phones the bar replaces the floating button).
import React from 'react';
import { FileText, MessageCircle } from 'lucide-react';
import { whatsappForPath } from '../content/whatsapp.ts';
import { openQuoteForm } from './LeadForms.tsx';

export function SiteActions({ basePath, lang }: { basePath: string; lang: 'ar' | 'en' }) {
  const wa = whatsappForPath(basePath, lang);
  const isAr = lang === 'ar';
  return (
    <>
      {/* Desktop: floating WhatsApp button */}
      <a
        href={wa.href}
        target="_blank"
        rel="noopener noreferrer"
        data-wa-location="floating"
        className="hidden lg:inline-flex fixed bottom-6 end-6 z-40 items-center gap-2.5 ps-4 pe-5 py-3.5 rounded-full bg-navy hover:bg-navy-deep text-white text-sm font-extrabold pill-shadow transition-colors"
      >
        <MessageCircle className="w-5 h-5 shrink-0 text-whatsapp" />
        <span>{wa.label}</span>
      </a>

      {/* Phones and tablets: fixed bottom bar */}
      <div
        className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur border-t border-hair px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]"
        data-wa-location="floating"
      >
        <div className="grid grid-cols-2 gap-2.5 max-w-[620px] mx-auto">
          <a
            href={wa.href}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-12 inline-flex items-center justify-center gap-2 rounded-full bg-navy active:bg-navy-deep text-white text-base font-extrabold"
          >
            <MessageCircle className="w-5 h-5 shrink-0 text-whatsapp" />
            <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
          </a>
          <button
            type="button"
            onClick={openQuoteForm}
            className="min-h-12 inline-flex items-center justify-center gap-2 rounded-full bg-white border border-edge active:bg-fog text-navy text-base font-extrabold cursor-pointer"
          >
            <FileText className="w-5 h-5 shrink-0" />
            <span>{isAr ? 'اطلب عرض سعر' : 'Get a quote'}</span>
          </button>
        </div>
      </div>
    </>
  );
}
