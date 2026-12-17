/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ConfidentialityVaultSection } from './components/ConfidentialityVaultSection.tsx';
import { DealDeskFooter } from './components/DealDeskFooter.tsx';
import { DossiersAndCantonSection } from './components/DossiersAndCantonSection.tsx';
import { GuideArticleTemplate } from './components/GuideArticleTemplate.tsx';
import { GuidesAndFaqSection } from './components/GuidesAndFaqSection.tsx';
import { GuidesHubPage } from './components/GuidesHubPage.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { HomeContainerSection } from './components/HomeContainerSection.tsx';
import { InspectionLabSection } from './components/InspectionLabSection.tsx';
import { JourneySection } from './components/JourneySection.tsx';
import { MarketPageTemplate } from './components/MarketPageTemplate.tsx';
import { Navbar } from './components/Navbar.tsx';
import { PortsEngineSection } from './components/PortsEngineSection.tsx';
import { ReadinessCalculatorPage } from './components/ReadinessCalculatorPage.tsx';
import { RealityCheckSection } from './components/RealityCheckSection.tsx';
import { ServicePageTemplate } from './components/ServicePageTemplate.tsx';
import { ServicesHubPage } from './components/ServicesHubPage.tsx';
import { SubPages } from './components/SubPages.tsx';
import {
  ChinaExhibitionsPage,
  TradeHubPage,
} from './components/TradeDirectoryPages.tsx';
import {
  ChinaTripPlannerPage,
  IndustrialHubsPage,
  ShippingCbmPage,
} from './components/TradeUtilityPages.tsx';
import { TracksAndWarehouseSection } from './components/TracksAndWarehouseSection.tsx';
import {
  ConfidentialityPage,
  HowWeWorkPage,
  WhoWeServePage,
} from './components/TrustPages.tsx';
import { WhatsAppModal } from './components/WhatsAppModal.tsx';
import { QuoteFormSheet } from './components/LeadForms.tsx';
import { SiteActions } from './components/SiteActions.tsx';
import { SupplierDirectoryPage, SupplierProfilePage } from './components/SupplierDirectory.tsx';
import { readInitialPageData, type PageData } from './lib/suppliers.ts';
import { getPillarGuideBySlug } from './data/guides.ts';
import { getMarketBySlug } from './data/markets.ts';
import { getFullServiceBySlug } from './data/services.ts';
import {
  getLangFromPath,
  getRouteSeo,
  localizePath,
  stripLangPrefix,
} from './seo/metadata.ts';

interface AppProps {
  initialPath?: string;
  /** Database data for the first render (build/SSR); the browser reads window.__AG_DATA__. */
  initialData?: PageData;
}

interface ModalState {
  open: boolean;
  projectId?: string;
  destId?: string;
  notes?: string;
  source?: string;
}

/** Site section for color identity: hero surface, accent and closing band (see index.css). */
function sectionForPath(basePath: string): string {
  if (basePath === '/' || basePath === '') return 'home';
  const first = basePath.split('/')[1] ?? '';
  if (first === 'services') return 'services';
  if (first === 'markets') return 'markets';
  if (first === 'guides') return 'guides';
  if (first === 'tools') return 'tools';
  if (first === 'suppliers') return 'suppliers';
  if (['how-we-work', 'who-we-serve', 'confidentiality', 'about', 'case-studies'].includes(first)) return 'trust';
  return 'default';
}

export default function App({ initialPath, initialData }: AppProps) {
  const [pathname, setPathname] = useState<string>(() => {
    if (initialPath) return initialPath;
    if (typeof window !== 'undefined') return window.location.pathname || '/';
    return '/';
  });

  const [modal, setModal] = useState<ModalState>({ open: false });

  // Page data belongs to the first page only; after navigating, pages fetch their own.
  const firstPage = useRef<{ path: string; data?: PageData }>({
    path: pathname,
    data: initialData ?? readInitialPageData(),
  });
  const pageData = pathname === firstPage.current.path ? firstPage.current.data : undefined;

  const lang = getLangFromPath(pathname);
  const basePath = stripLangPrefix(pathname);
  const isHomeCanvas = basePath === '/';
  const matchedService = basePath.startsWith('/services/')
    ? getFullServiceBySlug(basePath.replace('/services/', ''))
    : undefined;
  const matchedMarket = basePath.startsWith('/markets/')
    ? getMarketBySlug(basePath.replace('/markets/', ''))
    : undefined;
  const matchedGuide = basePath.startsWith('/guides/')
    ? getPillarGuideBySlug(basePath.replace('/guides/', ''))
    : undefined;

  // Keep <html lang dir>, <title>, and <meta description> synced on client navigation
  useEffect(() => {
    if (typeof document === 'undefined') return;
    // Supplier pages loaded later set their own title once the data arrives.
    const seo = getRouteSeo(pathname, window.location.origin, pageData);
    document.documentElement.lang = seo.lang;
    document.documentElement.dir = seo.dir;
    document.title = seo.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', seo.description);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  // Reset scroll to top smoothly on route changes (unless targeting a hash anchor)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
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
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      data-section={sectionForPath(basePath)}
      className="min-h-screen bg-white text-ink overflow-x-clip pb-[76px] lg:pb-0"
    >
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
            onOpenFlagship={() => navigate('/services/build-your-home-from-china')}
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
          <PortsEngineSection lang={lang} onNavigate={navigate} />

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

          {/* Chapters 12 & 13: Field Intelligence Guides + Trade Tools Strip + Objection-Crushing FAQ */}
          <GuidesAndFaqSection
            lang={lang}
            onOpenGuide={(slug) => navigate(`/guides/${slug}`)}
            onOpenGuidesHub={() => navigate('/guides')}
            onNavigate={navigate}
          />
        </main>
      ) : basePath === '/how-we-work' ? (
        <HowWeWorkPage lang={lang} onNavigate={navigate} onOpenModal={openModal} />
      ) : basePath === '/who-we-serve' ? (
        <WhoWeServePage lang={lang} onNavigate={navigate} onOpenModal={openModal} />
      ) : basePath === '/confidentiality' ? (
        <ConfidentialityPage lang={lang} onNavigate={navigate} onOpenModal={openModal} />
      ) : basePath === '/services' ? (
        <ServicesHubPage lang={lang} onNavigate={navigate} onOpenModal={openModal} />
      ) : matchedService ? (
        <ServicePageTemplate
          service={matchedService}
          lang={lang}
          onNavigate={navigate}
          onOpenModal={openModal}
        />
      ) : matchedMarket ? (
        <MarketPageTemplate
          market={matchedMarket}
          lang={lang}
          onNavigate={navigate}
          onOpenModal={openModal}
        />
      ) : basePath === '/guides' ? (
        <GuidesHubPage lang={lang} onNavigate={navigate} onOpenModal={openModal} />
      ) : matchedGuide ? (
        <GuideArticleTemplate
          guide={matchedGuide}
          lang={lang}
          onNavigate={navigate}
          onOpenModal={openModal}
        />
      ) : basePath === '/tools' ? (
        <TradeHubPage lang={lang} onNavigate={navigate} onOpenModal={openModal} />
      ) : basePath === '/tools/china-exhibitions' ? (
        <ChinaExhibitionsPage lang={lang} onNavigate={navigate} onOpenModal={openModal} />
      ) : basePath === '/suppliers' ? (
        <SupplierDirectoryPage lang={lang} onNavigate={navigate} initial={pageData?.suppliers} />
      ) : basePath.startsWith('/suppliers/') ? (
        <SupplierProfilePage
          key={basePath}
          slug={basePath.slice('/suppliers/'.length)}
          lang={lang}
          onNavigate={navigate}
          initial={pageData?.supplier}
        />
      ) : basePath === '/tools/china-industrial-hubs' ? (
        <IndustrialHubsPage lang={lang} onNavigate={navigate} />
      ) : basePath === '/tools/shipping-cbm-calculator' ? (
        <ShippingCbmPage lang={lang} onNavigate={navigate} />
      ) : basePath === '/tools/china-trip-planner' ? (
        <ChinaTripPlannerPage lang={lang} onNavigate={navigate} />
      ) : basePath === '/tools/import-readiness-calculator' ? (
        <ReadinessCalculatorPage lang={lang} onNavigate={navigate} />
      ) : (
        <SubPages
          basePath={basePath}
          lang={lang}
          onNavigate={navigate}
          onOpenModal={openModal}
        />
      )}

      {/* Chapter 14: Interactive Deal Desk Configurator + Midnight Footer */}
      <DealDeskFooter lang={lang} onNavigate={navigate} onToggleLang={toggleLanguage} />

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

      {/* WhatsApp: floating button on desktop, two-button bar on phones */}
      <SiteActions basePath={stripLangPrefix(pathname)} lang={lang} />

      {/* Quote form sheet (opened by the phone action bar and quote buttons) */}
      <QuoteFormSheet lang={lang} />
    </div>
  );
}
