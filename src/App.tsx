/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { Navbar, type Lang } from './components/Navbar';
import { HeroSearch, type SearchFilterState } from './components/HeroSearch';
import { StoryAndFerryMap } from './components/StoryAndFerryMap';
import { IlhabelaMapExplorer } from './components/IlhabelaMapExplorer';
import { SuitesAndBooking } from './components/SuitesAndBooking';
import { ExperiencesAndGastronomy } from './components/ExperiencesAndGastronomy';
import { InstagramGallery } from './components/InstagramGallery';
import { LuluGuide } from './components/LuluGuide';
import { Footer } from './components/Footer';

const GOOGLE_MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string) || '';

function getDefaultDates() {
  const start = new Date();
  start.setDate(start.getDate() + 18); // Defaults to >= 15 days so guests see Best Regular Minimum Rate
  const end = new Date(start);
  end.setDate(end.getDate() + 3); // 3 nights -> shows automatic 5% direct multi-night discount
  return {
    checkIn: start.toISOString().split('T')[0],
    checkOut: end.toISOString().split('T')[0],
  };
}

export default function App() {
  const defaultDates = getDefaultDates();

  const [lang, setLang] = useState<Lang>(() => {
    try {
      const param = new URLSearchParams(window.location.search).get('lang');
      return param === 'es' ? 'es' : 'pt';
    } catch {
      return 'pt';
    }
  });
  const [searchState, setSearchState] = useState<SearchFilterState>({
    checkIn: defaultDates.checkIn,
    checkOut: defaultDates.checkOut,
    guests: 2,
    hasPet: false,
    isPeak: false,
  });

  const [selectedSpotId, setSelectedSpotId] = useState<string>('praia-pereque');
  const [savedSpotIds, setSavedSpotIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('sirena_saved_spots');
      return raw ? JSON.parse(raw) : ['praia-pereque', 'trilha-agua-branca'];
    } catch {
      return ['praia-pereque', 'trilha-agua-branca'];
    }
  });

  const [highlightedSuiteId, setHighlightedSuiteId] = useState<string | null>(null);
  const [preselectedTourIds, setPreselectedTourIds] = useState<string[]>([]);
  const [luluOpen, setLuluOpen] = useState(false);
  const [sirenaPosition, setSirenaPosition] = useState<google.maps.LatLngLiteral | null>(null);
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  // Sync HTML lang, title, and description with selected language for multilingual SEO
  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'es';
    document.title =
      lang === 'pt'
        ? 'Sirena Ilhabela – Pousada em Água Branca, Praias e Reservas'
        : 'Sirena Ilhabela – Pousada en Água Branca, Playas y Reservas';
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute(
        'content',
        lang === 'pt'
          ? 'Reserve direto na Pousada Sirena Ilhabela em Água Branca: 9 suítes, piscina, Pet Friendly e guia interativo de 26 praias e cachoeiras a 5 min do Perequê.'
          : 'Reserva directo en Pousada Sirena Ilhabela en Água Branca: 9 suítes, piscina, Pet Friendly y guía interactiva de 26 playas y cascadas a 5 min de Perequê.'
      );
    }
  }, [lang]);

  // Listen to global Tier 1 / Tier 2 Google Maps Platform Demo Key quota events
  useEffect(() => {
    const onQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const hasGoogleMaps = Boolean(GOOGLE_MAPS_API_KEY) && !gmpQuotaExceeded;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleSaveSpot = (spotId: string) => {
    setSavedSpotIds((prev) => {
      const next = prev.includes(spotId) ? prev.filter((id) => id !== spotId) : [...prev, spotId];
      try {
        localStorage.setItem('sirena_saved_spots', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleToggleTour = (tourId: string) => {
    setPreselectedTourIds((prev) =>
      prev.includes(tourId) ? prev.filter((id) => id !== tourId) : [...prev, tourId]
    );
  };

  const handleHeroSubmit = (tab: 'acomodacoes' | 'experiencias' | 'servicos') => {
    if (tab === 'acomodacoes') {
      scrollToSection('reservas');
    } else if (tab === 'experiencias') {
      scrollToSection('mapa-praias');
    } else {
      scrollToSection('roteiros');
    }
  };

  const handleJumpToSpot = (spotId: string) => {
    setSelectedSpotId(spotId);
    scrollToSection('mapa-praias');
  };

  const handleHighlightSuite = (suiteId: string) => {
    setHighlightedSuiteId(suiteId);
    scrollToSection('reservas');
    setTimeout(() => setHighlightedSuiteId(null), 5000);
  };

  const content = (
    <div className="min-h-screen flex flex-col bg-[#FAFCFC] text-[#0F2A3F]">
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar lang={lang} onJumpToBooking={() => scrollToSection('reservas')} />

      <main className="flex-1">
        <HeroSearch
          lang={lang}
          onChangeLang={setLang}
          searchState={searchState}
          onChangeSearch={setSearchState}
          onSubmitSearch={handleHeroSubmit}
          onAskLulu={() => setLuluOpen(true)}
        />

        <StoryAndFerryMap
          lang={lang}
          hasGoogleMaps={hasGoogleMaps}
          onResolvedSirena={setSirenaPosition}
        />

        <IlhabelaMapExplorer
          lang={lang}
          selectedSpotId={selectedSpotId}
          onSelectSpot={setSelectedSpotId}
          savedSpotIds={savedSpotIds}
          onToggleSaveSpot={handleToggleSaveSpot}
          hasGoogleMaps={hasGoogleMaps}
          sirenaPosition={sirenaPosition}
        />

        <SuitesAndBooking
          lang={lang}
          searchState={searchState}
          onChangeSearch={setSearchState}
          highlightedSuiteId={highlightedSuiteId}
          preselectedTourIds={preselectedTourIds}
          onTogglePreselectedTour={handleToggleTour}
        />

        <ExperiencesAndGastronomy
          lang={lang}
          onExploreSpotOnMap={handleJumpToSpot}
          preselectedTourIds={preselectedTourIds}
          onToggleTour={handleToggleTour}
          onJumpToBooking={() => scrollToSection('reservas')}
        />

        <InstagramGallery lang={lang} />
      </main>

      <Footer lang={lang} />

      <LuluGuide
        lang={lang}
        isOpen={luluOpen}
        onToggleOpen={setLuluOpen}
        onJumpToSpot={handleJumpToSpot}
        onHighlightSuite={handleHighlightSuite}
        onJumpToFerry={() => scrollToSection('historia-balsa')}
      />
    </div>
  );

  if (GOOGLE_MAPS_API_KEY) {
    return (
      <APIProvider
        apiKey={GOOGLE_MAPS_API_KEY}
        language={lang === 'pt' ? 'pt-BR' : 'es'}
        region="BR"
        libraries={['marker', 'routes', 'places']}
      >
        {content}
      </APIProvider>
    );
  }

  return content;
}
