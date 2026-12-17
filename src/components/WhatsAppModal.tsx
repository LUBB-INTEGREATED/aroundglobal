import React, { useEffect, useState } from 'react';
import { Check, Copy, Lock, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../data/assets.ts';
import { DESTINATIONS, PROJECT_TYPES, UI_COPY, type Lang } from '../data/content.ts';

interface WhatsAppModalProps {
  isOpen: boolean;
  lang: Lang;
  initialProjectId?: string;
  initialDestId?: string;
  initialNotes?: string;
  source?: string;
  onClose: () => void;
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({
  isOpen,
  lang,
  initialProjectId,
  initialDestId,
  initialNotes,
  source = 'website_modal',
  onClose,
}) => {
  const copy = UI_COPY[lang].modal;
  const [projectId, setProjectId] = useState(initialProjectId || PROJECT_TYPES[0].id);
  const [destId, setDestId] = useState(initialDestId || DESTINATIONS[0].id);
  const [notes, setNotes] = useState(initialNotes || '');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setProjectId(initialProjectId || PROJECT_TYPES[0].id);
      setDestId(initialDestId || DESTINATIONS[0].id);
      setNotes(initialNotes || '');
      setCopied(false);
      setError('');
    }
  }, [isOpen, initialProjectId, initialDestId, initialNotes]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedProject = PROJECT_TYPES.find((p) => p.id === projectId) || PROJECT_TYPES[0];
  const selectedDest = DESTINATIONS.find((d) => d.id === destId) || DESTINATIONS[0];

  const waUrl = buildWhatsAppUrl({
    lang,
    projectType: selectedProject[lang],
    destination: selectedDest[lang],
    notes: notes.trim() || undefined,
    source,
  });

  const handleCopy = async () => {
    if (!projectId || !destId) {
      setError(copy.validationError);
      return;
    }
    const text = decodeURIComponent(waUrl.split('?text=')[1] || '');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-midnight/72 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-[580px] max-h-[92dvh] overflow-y-auto bg-white rounded-[28px] sm:rounded-[32px] card-shadow border border-hair">
        {/* Top Navy Accent Strip */}
        <div className="bg-gradient-to-l from-navy to-midnight px-6 sm:px-8 py-6 text-white flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-mint font-latin" dir="ltr">
              Guangzhou Deal Desk · {CONTACT.phoneDisplay}
            </p>
            <h3 id="wa-modal-title" className="text-xl sm:text-2xl font-bold leading-snug">
              {copy.title}
            </h3>
            <p className="text-base sm:text-sm text-white/80 leading-relaxed">{copy.sub}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white shrink-0 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-8 space-y-5">
          {/* Project Type */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-navy">{copy.projectLabel}</label>
            <div className="flex flex-wrap gap-2">
              {PROJECT_TYPES.map((item) => {
                const active = item.id === projectId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setProjectId(item.id);
                      setError('');
                    }}
                    className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-150 cursor-pointer border ${
                      active
                        ? 'bg-navy text-white border-navy shadow-sm'
                        : 'bg-fog text-ink border-hair hover:border-navy/40 hover:text-navy'
                    }`}
                  >
                    {item[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Destination */}
          <div className="space-y-2">
            <label htmlFor="modal-dest" className="block text-sm font-semibold text-navy">
              {copy.destLabel}
            </label>
            <select
              id="modal-dest"
              value={destId}
              onChange={(e) => {
                setDestId(e.target.value);
                setError('');
              }}
              className="w-full h-12 rounded-2xl border border-line bg-fog px-4 text-sm font-semibold text-navy focus:outline-none focus:border-navy focus:bg-white transition-colors"
            >
              {DESTINATIONS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d[lang]}
                </option>
              ))}
            </select>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <label htmlFor="modal-notes" className="block text-sm font-semibold text-navy">
              {copy.notesLabel}
            </label>
            <textarea
              id="modal-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={copy.notesPlaceholder}
              className="w-full rounded-2xl border border-line bg-fog p-4 text-sm text-ink placeholder:text-meta focus:outline-none focus:border-navy focus:bg-white transition-colors resize-none"
            />
          </div>

          {error && <p className="text-xs font-semibold text-risk">{error}</p>}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-action hover:bg-action-hover text-on-action font-semibold text-sm transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>{copy.submitBtn}</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-fog hover:bg-hair text-navy font-semibold text-sm border border-hair transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-verified" /> : <Copy className="w-4 h-4 text-meta" />}
              <span>{copied ? copy.copied : copy.copyBtn}</span>
            </button>
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-hair text-xs text-meta">
            <Lock className="w-3.5 h-3.5 text-verified shrink-0" />
            <span>{copy.confidentialNote}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
