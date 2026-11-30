/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { ConfidentialityVaultSection } from './components/ConfidentialityVaultSection.tsx';
import { DealDeskFooter } from './components/DealDeskFooter.tsx';
import { DossiersAndCantonSection } from './components/DossiersAndCantonSection.tsx';
import { GuidesAndFaqSection } from './components/GuidesAndFaqSection.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { HomeContainerSection } from './components/HomeContainerSection.tsx';
import { InspectionLabSection } from './components/InspectionLabSection.tsx';
import { JourneySection } from './components/JourneySection.tsx';
import { Navbar } from './components/Navbar.tsx';
import { PortsEngineSection } from './components/PortsEngineSection.tsx';
import { RealityCheckSection } from './components/RealityCheckSection.tsx';
import { SubPages } from './components/SubPages.tsx';
import { TracksAndWarehouseSection } from './components/TracksAndWarehouseSection.tsx';
import { WhatsAppModal } from './components/WhatsAppModal.tsx';
import {
  getLangFromPath,
  getRouteSeo,
  localizePath,
  stripLangPrefix,
} from './seo/metadata.ts';

interface AppProps {
  initialPath?: string;
}

interface ModalState {
  open: boolean;
  projectId?: string;
  destId?: string;
  notes?: string;
  source?: string;
}

const HOME_ANCHOR_ROUTES: Record<string, string> = {
  '/how-we-work': 'chapter-03',
  '/who-we-serve': 'chapter-06',
  '/confidentiality': 'chapter-09',
};

export default function App({ initialPath }: AppProps) {
  const [pathname, setPathname] = useState<string>(() => {
    if (initialPath) return initialPath;
    if (typeof window !== 'undefined') return window.location.pathname || '/';
    return '/';
  });

  const [modal, setModal] = useState<ModalState>({ open: false });

  const lang = getLangFromPath(pathname);
  const basePath = stripLangPrefix(pathname);
  const isHomeCanvas = basePath === '/' || basePath in HOME_ANCHOR_ROUTES;

  // Keep <html lang dir>, <title>, and <meta description> synced on client navigation
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const seo = getRouteSeo(pathname, window.location.origin);
    document.documentElement.lang = seo.lang;
    document.documentElement.dir = seo.dir;
    document.title = seo.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', seo.description);
    }
  }, [pathname]);

  // Listen to browser back/forward navigation
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => {
      setPathname(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Scroll to anchored chapter when landing directly on /how-we-work, /who-we-serve, /confidentiality
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const anchor = HOME_ANCHOR_ROUTES[basePath];
    if (anchor) {
      const id = window.setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return () => window.clearTimeout(id);
    }
  }, [basePath]);

  const navigate = useCallback(
    (targetBasePath: string, hash?: string) => {
      const nextPath = localizePath(targetBasePath, lang);
      if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
        window.history.pushState({}, '', nextPath + (hash ? `#${hash}` : ''));
      }
      setPathname(nextPath);

      if (typeof window !== 'undefined') {
        if (hash) {
          window.setTimeout(() => {
            const el = document.getElementById(hash);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }, 60);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    },
    [lang]
  );

  const toggleLanguage = useCallback(() => {
    const nextLang = lang === 'ar' ? 'en' : 'ar';
    const nextPath = localizePath(basePath, nextLang);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', nextPath);
    }
    setPathname(nextPath);
  }, [lang, basePath]);

  const openModal = useCallback(
    (preset?: { projectId?: string; destId?: string; notes?: string; source?: string }) => {
      setModal({
        open: true,
        projectId: preset?.projectId,
        destId: preset?.destId,
        notes: preset?.notes,
        source: preset?.source,
      });
    },
    []
  );

  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-white text-[#3D4654] overflow-x-clip">
      {/* Shared Floating Pill Navbar */}
      <Navbar
        lang={lang}
        currentBasePath={basePath}
        onNavigate={navigate}
        onToggleLang={toggleLanguage}
        onOpenModal={openModal}
      />

      {isHomeCanvas ? (
        <main>
          {/* Chapter 01: 3D Guangzhou Hero Stage + Deal-Starter Pill + Stats + Certificates */}
          <HeroSection
            lang={lang}
            onStartDeal={(preset) => openModal(preset)}
          />

          {/* Chapter 02: Reality Check — Three Losses Before the Ship Sails */}
          <RealityCheckSection lang={lang} />

          {/* Chapter 03: 3D Winding S-Curve Partner Journey */}
          <JourneySection lang={lang} />

          {/* Chapter 04: Inside the 3D Inspection Lab (#QC-2048) */}
          <InspectionLabSection
            lang={lang}
            onBookInspection={() =>
              openModal({
                projectId: 'wholesale',
                notes:
                  lang === 'ar'
                    ? 'أرغب بحجز فحص ميداني قبل الشحن (#QC)'
                    : 'I would like to book a pre-shipment field inspection (#QC)',
                source: 'chapter04_inspection_portal',
              })
            }
          />

          {/* Chapter 05: Build & Furnish Your Home in One Container */}
          <HomeContainerSection
            lang={lang}
            onSendPlan={(zoneTitle) =>
              openModal({
                projectId: 'home-building',
                notes:
                  lang === 'ar'
                    ? `توريد مواد فيلا — التركيز على: ${zoneTitle}`
                    : `Villa container sourcing — focus on: ${zoneTitle}`,
                source: 'chapter05_villa_container',
              })
            }
          />

          {/* Chapters 06 & 07: Four Tailored Tracks + Central Guangzhou Consolidation Warehouse */}
          <TracksAndWarehouseSection
            lang={lang}
            onSelectTrack={(projectId) =>
              openModal({
                projectId,
                source: `chapter06_track_${projectId}`,
              })
            }
            onNavigateServices={() => navigate('/services')}
          />

          {/* Chapter 08: Customs, Ports & Certificates Engine */}
          <PortsEngineSection lang={lang} />

          {/* Chapter 09: Signature Deep-Navy Confidentiality & Financial Safety Vault */}
          <ConfidentialityVaultSection lang={lang} />

          {/* Chapters 10 & 11: Open Shipping Dossiers + Canton Fair Accompaniment */}
          <DossiersAndCantonSection
            lang={lang}
            onDiscussDossier={(title, projectId) =>
              openModal({
                projectId,
                notes:
                  lang === 'ar'
                    ? `مشروع مشابه لـ: ${title}`
                    : `Project similar to: ${title}`,
                source: 'chapter10_dossier',
              })
            }
            onViewAllCases={() => navigate('/case-studies')}
          />

          {/* Chapters 12 & 13: Field Intelligence Guides + Objection-Crushing FAQ */}
          <GuidesAndFaqSection
            lang={lang}
            onOpenGuide={(slug) => navigate(`/guides/${slug}`)}
          />
        </main>
      ) : (
        <SubPages
          basePath={basePath}
          lang={lang}
          onNavigate={navigate}
          onOpenModal={openModal}
        />
      )}

      {/* Chapter 14: Interactive Deal Desk Configurator + Midnight Footer */}
      <DealDeskFooter lang={lang} onNavigate={navigate} />

      {/* Shared WhatsApp Qualification Modal */}
      <WhatsAppModal
        isOpen={modal.open}
        lang={lang}
        initialProjectId={modal.projectId}
        initialDestId={modal.destId}
        initialNotes={modal.notes}
        source={modal.source}
        onClose={() => setModal((m) => ({ ...m, open: false }))}
      />
    </div>
  );
}
