import { useState } from 'react';
import { Calendar, Users, PawPrint, Search, MapPin, Waves, Compass } from 'lucide-react';
import type { Lang } from './Navbar';

export interface SearchFilterState {
  checkIn: string;
  checkOut: string;
  guests: number;
  hasPet: boolean;
  isPeak: boolean;
}

interface HeroSearchProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  searchState: SearchFilterState;
  onChangeSearch: (next: SearchFilterState) => void;
  onSubmitSearch: (tab: 'acomodacoes' | 'experiencias' | 'servicos') => void;
  onAskLulu: (topic?: string) => void;
}

export function HeroSearch({
  lang,
  onChangeLang,
  searchState,
  onChangeSearch,
  onSubmitSearch,
  onAskLulu,
}: HeroSearchProps) {
  const [activeMode, setActiveMode] = useState<'acomodacoes' | 'experiencias' | 'servicos'>('acomodacoes');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const handleSearchClick = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitSearch(activeMode);
  };

  return (
    <section id="inicio" className="relative bg-[#FAFCFC] pt-6 pb-14 lg:pt-10 lg:pb-20 overflow-hidden">
      {/* Subtle Aqua Splash atmospheric backdrop wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[460px] bg-gradient-to-b from-[#85CDC7]/22 via-[#ECF8F6]/65 to-transparent"
      />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top utility row: Region kicker + ES/PT toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#187770]">
            <span>Água Branca, Ilhabela – SP</span>
            <span aria-hidden="true">·</span>
            <span>Pantone 14-4812 Aqua Splash</span>
            <span aria-hidden="true">·</span>
            <span>9 Suítes Privativas</span>
          </div>

          <div
            role="group"
            aria-label="Idioma"
            className="inline-flex items-center p-1 bg-white border border-[#DDEAE9] rounded-lg"
          >
            <button
              type="button"
              onClick={() => onChangeLang('pt')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                lang === 'pt'
                  ? 'bg-[#154366] text-white'
                  : 'text-[#31556E] hover:text-[#154366]'
              }`}
            >
              Português
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('es')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                lang === 'es'
                  ? 'bg-[#154366] text-white'
                  : 'text-[#31556E] hover:text-[#154366]'
              }`}
            >
              Español
            </button>
          </div>
        </div>

        {/* Hero 2-column split (balanced items-stretch) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left editorial column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <h1 className="font-display text-[clamp(2.25rem,4vw,3.6rem)] font-bold leading-[1.08] tracking-tight text-[#154366] mb-5">
                {lang === 'pt'
                  ? 'Sua casa azul em Ilhabela, entre praias turquesa e cachoeiras.'
                  : 'Tu casa azul en Ilhabela, entre playas turquesas y cascadas.'}
              </h1>

              <p className="text-base sm:text-lg text-[#31556E] leading-relaxed max-w-[58ch] mb-6">
                {lang === 'pt'
                  ? 'Hospedagem acolhedora na Água Branca a 4 minutos das cachoeiras e 5 minutos da Praia do Perequê. Reserve direto sem taxas de OTA e explore nossa guia interativa com 26 praias, 11 trilhas, secret points e passeios 4x4.'
                  : 'Alojamiento familiar en Água Branca a 4 minutos de las cascadas y 5 minutos de Praia do Perequê. Reserva directo sin comisiones de OTAs y explora nuestra guía interactiva con 26 playas, 11 senderos, secret points y paseos 4x4.'}
              </p>

              {/* Strategic Lulú greeting strip right inside the Hero */}
              <div className="flex items-center gap-4 p-4 bg-white border border-[#DDEAE9] rounded-2xl mb-6">
                <img
                  src="/src/assets/images/lulu_maritaca_1796863469284.jpg"
                  alt="Lulú, a maritaca guia do Sirena Ilhabela"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-xl object-cover shrink-0 border border-[#85CDC7]/50"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#154366]">
                    {lang === 'pt' ? 'Oi! Eu sou a Lulú, a maritaca do Sirena.' : '¡Hola! Soy Lulú, la maritaca de Sirena.'}
                  </p>
                  <p className="text-xs sm:text-sm text-[#496A80] mt-0.5">
                    {lang === 'pt'
                      ? 'Quer descobrir a praia mais perto ou qual das 9 suítes combina com seu grupo?'
                      : '¿Quieres saber qué playa está más cerca o cuál de las 9 suítes es ideal para tu grupo?'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onAskLulu('suite')}
                  className="px-3.5 py-2 text-xs font-semibold text-[#154366] bg-[#FEF9E3] hover:bg-[#F5C518] border border-[#F5C518]/60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {lang === 'pt' ? 'Falar com Lulú' : 'Hablar con Lulú'}
                </button>
              </div>
            </div>

            {/* Clean unboxed proof metrics */}
            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[#DDEAE9]">
              <div>
                <p className="font-mono text-xl sm:text-2xl font-semibold text-[#154366] tabular-nums">
                  2,2 km
                </p>
                <p className="text-xs text-[#496A80] mt-0.5">
                  {lang === 'pt' ? 'Praia do Perequê (5 min)' : 'Praia do Perequê (5 min)'}
                </p>
              </div>
              <div>
                <p className="font-mono text-xl sm:text-2xl font-semibold text-[#187770] tabular-nums">
                  -20%
                </p>
                <p className="text-xs text-[#496A80] mt-0.5">
                  {lang === 'pt' ? 'Reserva direta vs OTAs' : 'Reserva directa vs OTAs'}
                </p>
              </div>
              <div>
                <p className="font-mono text-xl sm:text-2xl font-semibold text-[#154366] tabular-nums">
                  47
                </p>
                <p className="text-xs text-[#496A80] mt-0.5">
                  {lang === 'pt' ? 'Praias, trilhas e mirantes' : 'Playas, rutas y miradores'}
                </p>
              </div>
            </div>
          </div>

          {/* Right visual carrier: Authentic Sirena Ilhabela Blue Facade */}
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#DDEAE9] bg-[#EBF4FA] min-h-[340px] lg:min-h-[450px]">
            {!heroImgFailed ? (
              <img
                src="/assets/sirena/pdf_photo_2.jpg"
                alt="Fachada azul do Sirena Ilhabela com varandas brancas e jardim tropical em Água Branca"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#85CDC7] to-[#154366] text-white p-8">
                <Waves className="w-12 h-12 mb-3" />
                <p className="font-display text-2xl font-bold">Sirena Ilhabela</p>
              </div>
            )}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0D2B42]/85 via-[#0D2B42]/40 to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white">
              <div>
                <p className="text-xs font-medium text-[#85CDC7]">
                  R. Benedito Bento de Souza, 161 · Água Branca
                </p>
                <p className="font-display text-lg font-semibold leading-snug">
                  {lang === 'pt'
                    ? 'Piscina, jardim tropical, cozinha e bar 24h'
                    : 'Piscina, jardín tropical, cocina y bar 24h'}
                </p>
              </div>
              <a
                href="#historia-balsa"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/95 text-[#154366] text-xs font-semibold hover:bg-[#F5C518] transition-colors whitespace-nowrap shrink-0"
              >
                <MapPin className="w-3.5 h-3.5" />
                {lang === 'pt' ? 'Ver rota da balsa' : 'Ver ruta de la balsa'}
              </a>
            </div>
          </div>
        </div>

        {/* Full-width Booking/Airbnb-style Search Bar Strip (Inspired by user's attached reference!) */}
        <div className="mt-10 bg-white border border-[#CDE0DF] rounded-2xl shadow-sm p-4 sm:p-5">
          {/* Category mode tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-[#EDF4F4]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveMode('acomodacoes')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeMode === 'acomodacoes'
                    ? 'bg-[#ECF8F6] text-[#154366]'
                    : 'text-[#496A80] hover:text-[#154366]'
                }`}
              >
                <Waves className="w-4 h-4 text-[#187770]" />
                {lang === 'pt' ? 'Acomodações (9 Suítes)' : 'Alojamientos (9 Suítes)'}
              </button>
              <button
                type="button"
                onClick={() => setActiveMode('experiencias')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeMode === 'experiencias'
                    ? 'bg-[#ECF8F6] text-[#154366]'
                    : 'text-[#496A80] hover:text-[#154366]'
                }`}
              >
                <Compass className="w-4 h-4 text-[#187770]" />
                {lang === 'pt' ? 'Praias & Experiências' : 'Playas & Experiencias'}
              </button>
              <button
                type="button"
                onClick={() => setActiveMode('servicos')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeMode === 'servicos'
                    ? 'bg-[#ECF8F6] text-[#154366]'
                    : 'text-[#496A80] hover:text-[#154366]'
                }`}
              >
                <MapPin className="w-4 h-4 text-[#187770]" />
                {lang === 'pt' ? 'Passeios 4x4 & Barco' : 'Paseos 4x4 & Barco'}
              </button>
            </div>

            <div className="text-xs text-[#496A80] hidden md:block">
              {lang === 'pt'
                ? 'Tarifa Mínima para reservas com ≥ 15 dias · Desconto até 15% em estadias longas'
                : 'Tarifa Mínima reservando con ≥ 15 días · Hasta 15% dto. en estadías largas'}
            </div>
          </div>

          {/* Search inputs grid */}
          <form
            onSubmit={handleSearchClick}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end"
          >
            <div className="lg:col-span-3">
              <label
                htmlFor="hero-checkin"
                className="block text-xs font-semibold text-[#154366] mb-1.5"
              >
                {lang === 'pt' ? 'Check-in (Quando)' : 'Check-in (Cuándo)'}
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-[#187770] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="hero-checkin"
                  type="date"
                  value={searchState.checkIn}
                  onChange={(e) => {
                    const nextIn = e.target.value;
                    let nextOut = searchState.checkOut;
                    if (nextOut <= nextIn) {
                      const d = new Date(nextIn + 'T00:00:00');
                      d.setDate(d.getDate() + 2);
                      nextOut = d.toISOString().split('T')[0];
                    }
                    onChangeSearch({ ...searchState, checkIn: nextIn, checkOut: nextOut });
                  }}
                  className="w-full pl-9 pr-3 py-2.5 text-sm font-mono tabular-nums bg-[#FAFCFC] border border-[#DDEAE9] rounded-xl text-[#154366] focus:outline-none focus:border-[#187770]"
                />
              </div>
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="hero-checkout"
                className="block text-xs font-semibold text-[#154366] mb-1.5"
              >
                Check-out
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-[#187770] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="hero-checkout"
                  type="date"
                  min={searchState.checkIn}
                  value={searchState.checkOut}
                  onChange={(e) => onChangeSearch({ ...searchState, checkOut: e.target.value })}
                  className="w-full pl-9 pr-3 py-2.5 text-sm font-mono tabular-nums bg-[#FAFCFC] border border-[#DDEAE9] rounded-xl text-[#154366] focus:outline-none focus:border-[#187770]"
                />
              </div>
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="hero-guests"
                className="block text-xs font-semibold text-[#154366] mb-1.5"
              >
                {lang === 'pt' ? 'Quem (Hóspedes)' : 'Quién (Viajeros)'}
              </label>
              <div className="relative">
                <Users className="w-4 h-4 text-[#187770] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  id="hero-guests"
                  value={searchState.guests}
                  onChange={(e) => onChangeSearch({ ...searchState, guests: Number(e.target.value) })}
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#FAFCFC] border border-[#DDEAE9] rounded-xl text-[#154366] font-medium focus:outline-none focus:border-[#187770]"
                >
                  {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                    <option key={n} value={n}>
                      {n}{' '}
                      {n === 1
                        ? lang === 'pt'
                          ? 'hóspede'
                          : 'viajero'
                        : lang === 'pt'
                          ? 'hóspedes'
                          : 'viajeros'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="lg:col-span-2">
              <span className="block text-xs font-semibold text-[#154366] mb-1.5">
                Pet Friendly
              </span>
              <button
                type="button"
                onClick={() => onChangeSearch({ ...searchState, hasPet: !searchState.hasPet })}
                className={`w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-medium rounded-xl border transition-colors cursor-pointer whitespace-nowrap ${
                  searchState.hasPet
                    ? 'bg-[#ECF8F6] border-[#187770] text-[#154366]'
                    : 'bg-[#FAFCFC] border-[#DDEAE9] text-[#496A80] hover:border-[#85CDC7]'
                }`}
              >
                <PawPrint className="w-4 h-4 text-[#187770]" />
                {searchState.hasPet
                  ? lang === 'pt'
                    ? 'Com Pet (+R$ 150)'
                    : 'Con Pet (+R$ 150)'
                  : lang === 'pt'
                    ? 'Adicionar pet'
                    : 'Agregar pet'}
              </button>
            </div>

            <div className="lg:col-span-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-[#154366] bg-[#F5C518] hover:bg-[#E5B509] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <Search className="w-4 h-4" />
                {lang === 'pt' ? 'Ver disponibilidade' : 'Buscar tarifas'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
