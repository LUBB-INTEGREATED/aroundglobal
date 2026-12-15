// Floating WhatsApp button on desktop and a fixed two-button bar on phones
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
        className="hidden lg:inline-flex fixed bottom-6 end-6 z-40 items-center gap-2.5 ps-4 pe-5 py-3.5 rounded-full bg-[#0E7C86] hover:bg-[#0A5C6B] text-white text-sm font-extrabold pill-shadow transition-colors"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span>{wa.label}</span>
      </a>

      {/* Phones and tablets: fixed bottom bar */}
      <div
        className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur border-t border-[#E3E8EE] px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]"
        data-wa-location="floating"
      >
        <div className="grid grid-cols-2 gap-2.5 max-w-[620px] mx-auto">
          <a
            href={wa.href}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-12 inline-flex items-center justify-center gap-2 rounded-full bg-[#0E7C86] active:bg-[#0A5C6B] text-white text-base font-extrabold"
          >
            <MessageCircle className="w-5 h-5 shrink-0" />
            <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
          </a>
          <button
            type="button"
            onClick={openQuoteForm}
            className="min-h-12 inline-flex items-center justify-center gap-2 rounded-full bg-[#0B2D61] active:bg-[#08224A] text-white text-base font-extrabold cursor-pointer"
          >
            <FileText className="w-5 h-5 shrink-0" />
            <span>{isAr ? 'اطلب عرض سعر' : 'Get a quote'}</span>
          </button>
        </div>
      </div>
    </>
  );
}
