import { useState } from 'react';
import {
  Navigation,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  ChevronLeft,
  Check,
  Copy,
  ExternalLink,
  PawPrint,
  Sun,
  Utensils,
  Wifi,
  Compass,
} from 'lucide-react';
import { FERRY_ROUTE_STEPS } from '../data/ilhaData';
import { SIRENA_CONTACT } from '../data/suites';
import { FerryGoogleMap } from './GoogleMapsRoutes';
import type { Lang } from './Navbar';

interface StoryAndFerryMapProps {
  lang: Lang;
  hasGoogleMaps: boolean;
  onResolvedSirena?: (pos: google.maps.LatLngLiteral) => void;
}

export function StoryAndFerryMap({
  lang,
  hasGoogleMaps,
  onResolvedSirena,
}: StoryAndFerryMapProps) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [mapMode, setMapMode] = useState<'google' | 'illustrated'>(
    hasGoogleMaps ? 'google' : 'illustrated'
  );
  const [copied, setCopied] = useState(false);
  const [showPetModal, setShowPetModal] = useState(false);

  const currentStep = FERRY_ROUTE_STEPS[activeStepIdx];

  const handleCopyAddress = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(SIRENA_CONTACT.address).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  // Build SVG path up to active step
  const fullPathD = 'M 75 270 C 90 245, 118 220, 145 190 C 175 170, 210 158, 250 150 C 292 142, 336 132, 385 122';
  const stepCoords = [
    { x: 75, y: 270 },
    { x: 145, y: 190 },
    { x: 235, y: 152 },
    { x: 315, y: 136 },
    { x: 385, y: 122 },
  ];

  const progressPoints = stepCoords
    .slice(0, activeStepIdx + 1)
    .map((pt) => `${pt.x},${pt.y}`)
    .join(' ');

  const amenities =
    lang === 'pt'
      ? [
          {
            icon: Sun,
            title: 'Piscina & Solário',
            desc: 'Piscina ao ar livre com espreguiçadeiras, guarda-sol e ducha externa pós-praia.',
          },
          {
            icon: Utensils,
            title: 'Cozinha e Bar 24h',
            desc: 'Disponibilidade contínua de cozinha e bar 24h + café da manhã opcional sob consulta.',
          },
          {
            icon: Compass,
            title: 'Quiosque Sirena Trip',
            desc: 'Agência própria na pousada para Jipe 4x4 Castelhanos, Flex Boat e trilhas guiadas.',
          },
          {
            icon: Wifi,
            title: 'Jardim, Wi-Fi & Pets',
            desc: 'Wi-Fi gratuito nos quartos e jardins + política Pet Friendly com varandas fechadas.',
          },
        ]
      : [
          {
            icon: Sun,
            title: 'Piscina & Solario',
            desc: 'Piscina al aire libre con camastros, sombrillas y ducha externa al volver de la playa.',
          },
          {
            icon: Utensils,
            title: 'Cocina y Bar 24h',
            desc: 'Disponibilidad continua de cocina y bar 24 horas + desayuno opcional bajo consulta.',
          },
          {
            icon: Compass,
            title: 'Quiosque Sirena Trip',
            desc: 'Agencia propia para Jipe 4x4 a Castelhanos, Flex Boat y senderos con guía PEIb.',
          },
          {
            icon: Wifi,
            title: 'Jardín, Wi-Fi & Pets',
            desc: 'Wi-Fi gratuito en suítes y áreas verdes + política Pet Friendly con terrazas cerradas.',
          },
        ];

  return (
    <section id="historia-balsa" className="py-16 lg:py-24 bg-white border-y border-[#DDEAE9]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Part A: Quem Somos & Nossa História */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16 lg:mb-20">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold text-[#187770] mb-2">
              {lang === 'pt' ? '01. Quem somos · Nossa história em Ilhabela' : '01. Quiénes somos · Nuestra historia en la isla'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#154366] leading-tight mb-5">
              {lang === 'pt'
                ? 'Hospitalidade caiçara de verdade na nossa casa azul da Água Branca.'
                : 'Hospitalidad isleña auténtica en nuestra casa azul de Água Branca.'}
            </h2>
            <p className="text-[#31556E] text-base leading-relaxed mb-4">
              {lang === 'pt'
                ? 'O Sirena Ilhabela nasceu do desejo de receber viajantes como amigos em casa — combinando a brisa da Mata Atlântica na Água Branca com a praticidade de estar a 5 minutos da Praia do Perequê e a 4 minutos das 5 cachoeiras do Parque Estadual.'
                : 'Sirena Ilhabela nació con el propósito de recibir a cada viajero como en casa: combinando la frescura de la Mata Atlántica en Água Branca con la comodidad de estar a 5 minutos de Praia do Perequê y a 4 minutos de las 5 cascadas del Parque Estadual.'}
            </p>
            <p className="text-[#31556E] text-base leading-relaxed mb-6">
              {lang === 'pt'
                ? 'Com 9 suítes privativas para até 37 hóspedes — do térreo com churrasqueira e cozinha às suítes superiores com ar-condicionado e varanda — somos base completa para casais, famílias, grupos de amigos e Pet Parents explorarem toda a ilha.'
                : 'Con 9 suítes privadas para hasta 37 huéspedes — desde planta baja con parrilla y cocina hasta suítes superiores con aire acondicionado y balcón — somos el punto de partida ideal para parejas, familias, grupos y Pet Parents.'}
            </p>

            {/* Infrastructure 2x2 clean grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {amenities.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-xl bg-[#FAFCFC] border border-[#DDEAE9]"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <Icon className="w-4 h-4 text-[#187770] shrink-0" />
                      <h3 className="font-sans text-sm font-bold text-[#154366]">{item.title}</h3>
                    </div>
                    <p className="text-xs text-[#496A80] leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Pet Friendly callout button */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#ECF8F6] border border-[#85CDC7]/60">
              <div className="flex items-center gap-3">
                <PawPrint className="w-5 h-5 text-[#187770] shrink-0" />
                <div>
                  <p className="text-sm font-bold text-[#154366]">
                    {lang === 'pt' ? 'Bem-vindos Pet Parents!' : '¡Bienvenidos Pet Parents!'}
                  </p>
                  <p className="text-xs text-[#31556E]">
                    {lang === 'pt'
                      ? 'Taxa única de higienização: R$ 150 por estadia · Suítes com varanda fechada'
                      : 'Tasa única de higienización: R$ 150 por estadía · Suítes con terraza cerrada'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowPetModal(true)}
                className="px-3.5 py-2 text-xs font-semibold text-[#154366] bg-white hover:bg-[#F5C518] border border-[#CDE0DF] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                {lang === 'pt' ? 'Ver política Pet' : 'Ver política Pet'}
              </button>
            </div>
          </div>

          {/* Right visual composition: Pool + Direct Contact card */}
          <div className="lg:col-span-6 space-y-5">
            <div className="grid grid-cols-2 gap-3.5">
              <div className="rounded-2xl overflow-hidden border border-[#DDEAE9] aspect-[3/4] bg-[#EBF4FA]">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.07.20_e2422ab2.jpeg"
                  alt="Piscina do Sirena Ilhabela ao entardecer com espreguiçadeiras, varanda iluminada e montanhas de Ilhabela"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#DDEAE9] aspect-[3/4] bg-[#EBF4FA]">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.08.19_c1f0b4b5.jpeg"
                  alt="Piscina azul turquesa do Sirena Ilhabela com parede amarela tropical, bar e Mata Atlântica ao fundo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#154366] text-white">
              <p className="text-xs font-semibold text-[#85CDC7] mb-2">
                {lang === 'pt' ? 'Canais Oficiais de Atendimento Direto' : 'Canales Oficiales de Atención Directa'}
              </p>
              <p className="text-sm font-medium text-white/95 mb-4">{SIRENA_CONTACT.address}</p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`https://wa.me/${SIRENA_CONTACT.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F5C518] text-[#154366] text-xs font-bold hover:bg-[#E5B509] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5" />
                  WhatsApp {SIRENA_CONTACT.phoneDisplay}
                </a>
                <a
                  href={`mailto:${SIRENA_CONTACT.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/12 hover:bg-white/20 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {SIRENA_CONTACT.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#85CDC7]" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied
                    ? lang === 'pt'
                      ? 'Endereço copiado'
                      : 'Dirección copiada'
                    : lang === 'pt'
                      ? 'Copiar endereço'
                      : 'Copiar dirección'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Part B: Interactive Route from the Ferry (Balsa) to Sirena Ilhabela's Door */}
        <div className="pt-12 border-t border-[#DDEAE9]">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#187770] mb-1.5">
                {lang === 'pt'
                  ? '02. Como chegar · Trajeto interativo desde a Balsa'
                  : '02. Cómo llegar · Trayecto interactivo desde la Balsa'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#154366]">
                {lang === 'pt'
                  ? 'Da saída da Balsa até a nossa porta em 9 minutos (3,8 km)'
                  : 'Desde que bajas de la Balsa hasta nuestra puerta en 9 minutos (3,8 km)'}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={SIRENA_CONTACT.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#154366] hover:bg-[#1D5682] rounded-lg transition-colors whitespace-nowrap"
              >
                <Navigation className="w-3.5 h-3.5" />
                {lang === 'pt' ? 'Abrir rota no Google Maps' : 'Abrir ruta en Google Maps'}
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={SIRENA_CONTACT.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#154366] bg-[#ECF8F6] hover:bg-[#85CDC7]/40 border border-[#85CDC7] rounded-lg transition-colors whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5" />
                Waze
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Interactive Route Map: Live Google Maps + Illustrated 5-Step Switcher */}
            <div className="lg:col-span-7 rounded-2xl border border-[#CDE0DF] bg-[#EAF6F6] overflow-hidden flex flex-col">
              <div className="px-4 py-3 bg-white border-b border-[#DDEAE9] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-medium text-[#31556E]">
                  <span className="font-semibold text-[#154366]">Balsa (Barra Velha)</span>
                  <span aria-hidden="true">→</span>
                  <span className="font-semibold text-[#187770]">Sirena Ilhabela</span>
                </div>

                <div className="flex items-center gap-2">
                  {hasGoogleMaps && (
                    <div className="inline-flex items-center p-0.5 bg-[#F3F8F8] border border-[#DDEAE9] rounded-lg">
                      <button
                        type="button"
                        onClick={() => setMapMode('google')}
                        className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          mapMode === 'google'
                            ? 'bg-[#154366] text-white'
                            : 'text-[#31556E] hover:text-[#154366]'
                        }`}
                      >
                        Google Maps
                      </button>
                      <button
                        type="button"
                        onClick={() => setMapMode('illustrated')}
                        className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          mapMode === 'illustrated'
                            ? 'bg-[#154366] text-white'
                            : 'text-[#31556E] hover:text-[#154366]'
                        }`}
                      >
                        {lang === 'pt' ? 'Guia 5 etapas' : 'Guía 5 pasos'}
                      </button>
                    </div>
                  )}
                  <span className="font-mono text-xs font-semibold text-[#154366] tabular-nums whitespace-nowrap">
                    {currentStep.kmFromFerry} · {currentStep.timeFromFerry}
                  </span>
                </div>
              </div>

              {hasGoogleMaps && mapMode === 'google' ? (
                <div className="flex-1">
                  <FerryGoogleMap lang={lang} onResolvedSirena={onResolvedSirena} />
                </div>
              ) : (
              <div className="relative flex-1 min-h-[300px] p-4 flex items-center justify-center">
                <svg
                  viewBox="0 0 460 320"
                  className="w-full h-full max-h-[360px]"
                  role="img"
                  aria-label={
                    lang === 'pt'
                      ? 'Mapa interativo do trajeto da Balsa de Ilhabela até o Sirena Ilhabela na Água Branca'
                      : 'Mapa interactivo del trayecto desde la Balsa de Ilhabela hasta Sirena Ilhabela en Água Branca'
                  }
                >
                  {/* Canal de São Sebastião (Aqua Splash water) */}
                  <rect x="0" y="0" width="460" height="320" fill="#D4EEEC" rx="14" />
                  <path
                    d="M 0 0 L 142 0 C 128 85, 118 145, 95 215 C 82 252, 65 285, 48 320 L 0 320 Z"
                    fill="#85CDC7"
                    opacity="0.55"
                  />

                  {/* Ilhabela landmass (West coast + Água Branca green valley) */}
                  <path
                    d="M 140 0 L 460 0 L 460 320 L 58 320 C 75 270, 96 225, 120 175 C 136 140, 146 95, 152 45 Z"
                    fill="#F4FAF6"
                    stroke="#85CDC7"
                    strokeWidth="2"
                  />

                  {/* Parque Estadual Mata Atlântica contour hills */}
                  <path
                    d="M 275 40 C 330 25, 415 35, 455 95 L 455 280 C 405 260, 345 235, 310 195 C 280 160, 260 110, 275 40 Z"
                    fill="#DDF0E4"
                    opacity="0.85"
                  />

                  {/* Reference labels */}
                  <text x="16" y="45" fill="#154366" fontSize="11" fontWeight="600" opacity="0.8">
                    Canal de São Sebastião
                  </text>
                  <text x="16" y="252" fill="#154366" fontSize="10" fontWeight="600" opacity="0.75">
                    Ferry São Sebastião ⇄
                  </text>
                  <text x="325" y="72" fill="#1D6B52" fontSize="10.5" fontWeight="600">
                    Parque Estadual (PEIb)
                  </text>
                  <text x="330" y="88" fill="#1D6B52" fontSize="9.5" opacity="0.85">
                    Trilha Água Branca (1,8 km)
                  </text>
                  <text x="130" y="138" fill="#187770" fontSize="10" fontWeight="600">
                    Praia do Perequê
                  </text>

                  {/* Full planned road dashed background */}
                  <path
                    d={fullPathD}
                    fill="none"
                    stroke="#B9D7D5"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <path
                    d={fullPathD}
                    fill="none"
                    stroke="#154366"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                  />

                  {/* Active traveled progress polyline */}
                  {activeStepIdx > 0 && (
                    <polyline
                      points={progressPoints}
                      fill="none"
                      stroke="#F5C518"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}

                  {/* Clickable step waypoints */}
                  {FERRY_ROUTE_STEPS.map((step, idx) => {
                    const pt = stepCoords[idx];
                    const isActive = idx === activeStepIdx;
                    const isPassed = idx < activeStepIdx;
                    const isSirena = idx === FERRY_ROUTE_STEPS.length - 1;

                    return (
                      <g
                        key={step.step}
                        onClick={() => setActiveStepIdx(idx)}
                        className="cursor-pointer"
                      >
                        {isActive && (
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="18"
                            fill="#F5C518"
                            opacity="0.32"
                          />
                        )}
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isSirena ? 13 : isActive ? 11 : 8.5}
                          fill={
                            isActive
                              ? '#F5C518'
                              : isSirena
                                ? '#154366'
                                : isPassed
                                  ? '#187770'
                                  : '#FFFFFF'
                          }
                          stroke="#154366"
                          strokeWidth="2.5"
                        />
                        <text
                          x={pt.x}
                          y={pt.y + 3.5}
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="700"
                          fill={isActive ? '#154366' : isSirena || isPassed ? '#FFFFFF' : '#154366'}
                        >
                          {step.step}
                        </text>
                        {idx === 0 && (
                          <text
                            x={pt.x + 14}
                            y={pt.y + 22}
                            fontSize="10.5"
                            fontWeight="700"
                            fill="#154366"
                          >
                            Balsa Ilhabela
                          </text>
                        )}
                        {isSirena && (
                          <text
                            x={pt.x - 10}
                            y={pt.y - 19}
                            textAnchor="middle"
                            fontSize="11"
                            fontWeight="700"
                            fill="#154366"
                          >
                            Sirena Ilhabela (161)
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>
              )}

              {/* Step progress bar footer */}
              <div className="px-5 py-3 bg-white border-t border-[#DDEAE9] flex items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={activeStepIdx === 0}
                  onClick={() => setActiveStepIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg border border-[#DDEAE9] text-[#154366] hover:bg-[#ECF8F6] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  {lang === 'pt' ? 'Etapa anterior' : 'Paso anterior'}
                </button>
                <span className="font-mono text-xs text-[#496A80] tabular-nums">
                  {activeStepIdx + 1} / {FERRY_ROUTE_STEPS.length}
                </span>
                <button
                  type="button"
                  disabled={activeStepIdx === FERRY_ROUTE_STEPS.length - 1}
                  onClick={() =>
                    setActiveStepIdx((i) => Math.min(FERRY_ROUTE_STEPS.length - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#154366] text-white hover:bg-[#1D5682] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {lang === 'pt' ? 'Próxima etapa' : 'Siguiente paso'}
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Interactive Step List + Lulú Arrival Tip */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                {FERRY_ROUTE_STEPS.map((step, idx) => {
                  const active = idx === activeStepIdx;
                  return (
                    <button
                      key={step.step}
                      type="button"
                      onClick={() => setActiveStepIdx(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#ECF8F6] border-[#187770]'
                          : 'bg-white border-[#DDEAE9] hover:border-[#85CDC7]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-bold text-[#154366]">
                          0{step.step}. {lang === 'pt' ? step.titlePt : step.titleEs}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-[#187770] tabular-nums shrink-0">
                          {step.kmFromFerry}
                        </span>
                      </div>
                      {active && (
                        <p className="text-xs text-[#31556E] leading-relaxed mt-1">
                          {lang === 'pt' ? step.descriptionPt : step.descriptionEs}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Contextual Lulú Arrival Tip */}
              <div className="p-4 rounded-xl bg-[#FEF9E3] border border-[#F5C518]/70 flex items-start gap-3">
                <img
                  src="/src/assets/images/lulu_maritaca_1796863469284.jpg"
                  alt="Dica da Lulú"
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-lg object-cover shrink-0 border border-[#F5C518]"
                />
                <div>
                  <p className="text-xs font-bold text-[#154366]">
                    {lang === 'pt' ? 'Dica da Lulú neste trecho' : 'Tip de Lulú en este tramo'}
                  </p>
                  <p className="text-xs text-[#31556E] leading-relaxed mt-0.5">
                    {lang === 'pt' ? currentStep.luluNotePt : currentStep.luluNoteEs}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Official Pet-Friendly Policy Modal */}
      {showPetModal && (
        <div
          className="fixed inset-0 z-50 bg-[#0D2B42]/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowPetModal(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden border border-[#DDEAE9] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#DDEAE9] flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-[#154366]">
                {lang === 'pt' ? 'Política Pet Friendly · Sirena Ilhabela' : 'Política Pet Friendly · Sirena Ilhabela'}
              </h3>
              <button
                type="button"
                onClick={() => setShowPetModal(false)}
                className="px-3 py-1 text-xs font-semibold text-[#154366] hover:bg-[#ECF8F6] rounded-lg cursor-pointer"
              >
                {lang === 'pt' ? 'Fechar' : 'Cerrar'}
              </button>
            </div>
            <div className="p-4 bg-[#FAFCFC]">
              <img
                src="/assets/aistudio/politica-pets_4c90324a.jpeg"
                alt="Política Pet Friendly oficial do Sirena Ilhabela - Taxa de limpeza R$ 150"
                referrerPolicy="no-referrer"
                className="w-full max-h-[70vh] object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
