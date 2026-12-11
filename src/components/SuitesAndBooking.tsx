import { useMemo, useState } from 'react';
import {
  Users,
  Wind,
  ChefHat,
  Flame,
  Check,
  Calendar,
  PawPrint,
  X,
  MessageCircle,
  Mail,
  Table,
  ChevronDown,
  ChevronUp,
  Info,
  Sparkles,
} from 'lucide-react';
import {
  SUITES,
  PARTNER_TOURS,
  SIRENA_CONTACT,
  calculateSuitePricing,
  type Suite,
  type SuiteCategory,
} from '../data/suites';
import type { SearchFilterState } from './HeroSearch';
import type { Lang } from './Navbar';

interface SuitesAndBookingProps {
  lang: Lang;
  searchState: SearchFilterState;
  onChangeSearch: (next: SearchFilterState) => void;
  highlightedSuiteId: string | null;
  preselectedTourIds: string[];
  onTogglePreselectedTour: (tourId: string) => void;
}

interface SavedBooking {
  code: string;
  suiteName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  total: number;
  guestName: string;
  createdAt: string;
}

const formatBRL = (val: number) =>
  `R$ ${val.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

export function SuitesAndBooking({
  lang,
  searchState,
  onChangeSearch,
  highlightedSuiteId,
  preselectedTourIds,
  onTogglePreselectedTour,
}: SuitesAndBookingProps) {
  const [categoryFilter, setCategoryFilter] = useState<'all' | SuiteCategory>('all');
  const [onlyAC, setOnlyAC] = useState(false);
  const [onlyKitchen, setOnlyKitchen] = useState(false);
  const [onlyGroundFloor, setOnlyGroundFloor] = useState(false);
  const [showRateTable, setShowRateTable] = useState(false);

  // Selected suite for details or checkout
  const [bookingSuite, setBookingSuite] = useState<Suite | null>(null);
  const [detailSuite, setDetailSuite] = useState<Suite | null>(null);
  const [wantBreakfastInfo, setWantBreakfastInfo] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestNotes, setGuestNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<SavedBooking | null>(() => {
    try {
      const raw = localStorage.getItem('sirena_last_booking');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  // Compute pricing for each suite based on current check-in, check-out, season, and pet flag
  const suitesWithPricing = useMemo(() => {
    return SUITES.map((suite) => ({
      suite,
      pricing: calculateSuitePricing(
        suite,
        searchState.checkIn,
        searchState.checkOut,
        searchState.isPeak,
        searchState.hasPet
      ),
      fitsGuests: suite.capacity >= searchState.guests,
    }));
  }, [searchState]);

  const filteredSuites = useMemo(() => {
    return suitesWithPricing.filter(({ suite }) => {
      if (categoryFilter !== 'all' && suite.category !== categoryFilter) return false;
      if (onlyAC && !suite.hasAC) return false;
      if (onlyKitchen && !suite.hasKitchen) return false;
      if (onlyGroundFloor && !suite.isGroundFloor) return false;
      return true;
    });
  }, [suitesWithPricing, categoryFilter, onlyAC, onlyKitchen, onlyGroundFloor]);

  // Sample pricing metadata from Suite 1 to explain active pricing rule
  const activePricingMeta = suitesWithPricing[0].pricing;

  // Smart Lulú recommendation based on current guests & search filters
  const luluRecommendation = useMemo(() => {
    const g = searchState.guests;
    if (g >= 6) {
      return {
        suite: SUITES.find((s) => s.number === 7)!,
        reasonPt: `Para ${g} pessoas juntas, a Suíte Ross (Quarto 7) tem dois ambientes conectados com 7 leitos e excelente custo por pessoa!`,
        reasonEs: `Para ${g} personas juntas, la Suíte Ross (Quarto 7) ofrece dos ambientes conectados con 7 camas y excelente valor por persona.`,
      };
    }
    if (g >= 4 && onlyAC) {
      return {
        suite: SUITES.find((s) => s.number === 3)!,
        reasonPt: `Para ${g} hóspedes com ar-condicionado e varanda vista piscina, recomendo a Suíte Terezina (3) ou Guarany (4).`,
        reasonEs: `Para ${g} viajeros con aire acondicionado y balcón vista piscina, te recomiendo Suíte Terezina (3) o Guarany (4).`,
      };
    }
    if (g >= 4) {
      return {
        suite: SUITES.find((s) => s.number === 2)!,
        reasonPt: `Para ${g} pessoas, o Chalé Aymoré (2) tem cozinha equipada e churrasqueira no térreo; se preferir ar-condicionado, veja Terezina (3) ou Guarany (4).`,
        reasonEs: `Para ${g} viajeros, el Chalé Aymoré (2) tiene cocina equipada y parrilla en planta baja; si prefieres A/C, mira Terezina (3) o Guarany (4).`,
      };
    }
    if (g === 3) {
      return {
        suite: SUITES.find((s) => s.number === 8)!,
        reasonPt:
          'Para 3 pessoas com praticidade de cozinhar sem escadas, o Mini Chalé Dart (Quarto 8) é perfeito!',
        reasonEs:
          'Para 3 personas con cocina completa y acceso sin escaleras, el Mini Chalé Dart (Quarto 8) es ideal.',
      };
    }
    if (searchState.hasPet) {
      return {
        suite: SUITES.find((s) => s.number === 1)!,
        reasonPt:
          'Viajando em casal com pet? A Suíte Asturias (Quarto 1) no térreo tem terraço privativo, jardim pertinho e churrasqueira!',
        reasonEs:
          '¿Viajas en pareja con tu pet? La Suíte Asturias (Quarto 1) en planta baja tiene terraza privada, jardín y parrilla.',
      };
    }
    return {
      suite: SUITES.find((s) => s.number === 5)!,
      reasonPt:
        'Para casal, as Suítes Velásquez (5) e Campos (6) ficam em frente à piscina com a melhor tarifa; já a Asturias (1) oferece terraço e churrasqueira no térreo.',
      reasonEs:
        'Para parejas, las Suítes Velásquez (5) y Campos (6) están frente a la piscina con la mejor tarifa; Asturias (1) suma terraza y parrilla en planta baja.',
    };
  }, [searchState.guests, searchState.hasPet, onlyAC]);

  const activeCheckoutPricing = useMemo(() => {
    if (!bookingSuite) return null;
    return calculateSuitePricing(
      bookingSuite,
      searchState.checkIn,
      searchState.checkOut,
      searchState.isPeak,
      searchState.hasPet
    );
  }, [bookingSuite, searchState]);

  const selectedToursTotal = useMemo(() => {
    return preselectedTourIds.reduce((sum, id) => {
      const tour = PARTNER_TOURS.find((t) => t.id === id);
      if (!tour) return sum;
      return sum + (tour.pricingType === 'per_person' ? tour.pricePerUnit * searchState.guests : tour.pricePerUnit);
    }, 0);
  }, [preselectedTourIds, searchState.guests]);

  const grandTotal = activeCheckoutPricing
    ? activeCheckoutPricing.accommodationSubtotal + activeCheckoutPricing.petFeeTotal + selectedToursTotal
    : 0;

  const handleConfirmDirectBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingSuite || !activeCheckoutPricing) return;

    if (!guestName.trim() || !guestPhone.trim() || !guestEmail.includes('@')) {
      setFormError(
        lang === 'pt'
          ? 'Preencha nome completo, WhatsApp e um e-mail válido para gerar sua pré-reserva.'
          : 'Completa nombre, WhatsApp y un correo válido para generar tu pre-reserva.'
      );
      return;
    }

    setFormError('');
    const code = `SIR-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: SavedBooking = {
      code,
      suiteName: `Quarto ${bookingSuite.number} — ${bookingSuite.name}`,
      checkIn: searchState.checkIn,
      checkOut: searchState.checkOut,
      guests: searchState.guests,
      total: grandTotal,
      guestName: guestName.trim(),
      createdAt: new Date().toLocaleDateString('pt-BR'),
    };
    setConfirmedBooking(record);
    try {
      localStorage.setItem('sirena_last_booking', JSON.stringify(record));
    } catch {
      // ignore storage errors
    }
  };

  const buildWhatsAppMessage = () => {
    if (!bookingSuite || !activeCheckoutPricing) return '';
    const tourNames = preselectedTourIds
      .map((id) => PARTNER_TOURS.find((t) => t.id === id)?.namePt)
      .filter(Boolean)
      .join(', ');

    const lines = [
      `Olá Sirena Ilhabela! Gostaria de confirmar minha reserva direta (${confirmedBooking?.code || 'Site Oficial'}):`,
      `• Suíte: Quarto ${bookingSuite.number} — ${bookingSuite.name}`,
      `• Datas: ${searchState.checkIn} até ${searchState.checkOut} (${activeCheckoutPricing.nights} noites)`,
      `• Hóspedes: ${searchState.guests}${searchState.hasPet ? ' + Pet Friendly (+R$ 150)' : ''}`,
      `• Regra tarifária: ${activeCheckoutPricing.tierLabelPt}${activeCheckoutPricing.discountPercent ? ` (-${activeCheckoutPricing.discountPercent}%)` : ''}`,
      tourNames ? `• Passeios Sirena Trip: ${tourNames}` : null,
      wantBreakfastInfo ? '• Interesse em Café da Manhã opcional' : null,
      `• Total estimado: ${formatBRL(grandTotal)}`,
      guestName ? `• Nome: ${guestName} | Tel: ${guestPhone}` : null,
      guestNotes ? `• Observações: ${guestNotes}` : null,
    ].filter(Boolean);

    return encodeURIComponent(lines.join('\n'));
  };

  return (
    <section id="reservas" className="py-16 lg:py-24 bg-white border-y border-[#DDEAE9]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#187770] mb-1.5">
              {lang === 'pt'
                ? '04. Motor de Reservas Diretas · Tarifário Oficial 2026–2027'
                : '04. Motor de Reservas Directas · Tarifario Oficial 2026–2027'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#154366] leading-tight">
              {lang === 'pt'
                ? 'Nossas 9 suítes privativas com tarifa direta garantida'
                : 'Nuestras 9 suítes privadas con tarifa directa garantizada'}
            </h2>
            <p className="text-sm sm:text-base text-[#31556E] mt-2">
              {lang === 'pt'
                ? 'Preços calculados automaticamente conforme antecedência (≥15d Mínima · 4–14d Média · 0–3d Máxima) e período. Economize 20% reservando direto conosco em vez de OTAs.'
                : 'Tarifas calculadas automáticamente según anticipación (≥15d Mínima · 4–14d Media · 0–3d Máxima) y temporada. Ahorra 20% reservando directo frente a OTAs.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowRateTable((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#154366] bg-[#FAFCFC] hover:bg-[#ECF8F6] border border-[#CDE0DF] rounded-xl transition-colors whitespace-nowrap self-start lg:self-end cursor-pointer"
          >
            <Table className="w-4 h-4 text-[#187770]" />
            {showRateTable
              ? lang === 'pt'
                ? 'Ocultar tabela comparativa'
                : 'Ocultar tabla comparativa'
              : lang === 'pt'
                ? 'Comparar todas as 9 suítes'
                : 'Comparar las 9 suítes'}
            {showRateTable ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Booking.com Control Bar (Dates, Travelers, Period Regular/Pico, Pet) */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#F3F8F8] border border-[#CDE0DF] mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
            <div className="lg:col-span-2">
              <label htmlFor="bk-in" className="block text-xs font-semibold text-[#154366] mb-1">
                Check-in
              </label>
              <input
                id="bk-in"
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
                className="w-full px-3 py-2 text-xs font-mono tabular-nums bg-white border border-[#CDE0DF] rounded-lg text-[#154366]"
              />
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="bk-out" className="block text-xs font-semibold text-[#154366] mb-1">
                Check-out
              </label>
              <input
                id="bk-out"
                type="date"
                min={searchState.checkIn}
                value={searchState.checkOut}
                onChange={(e) => onChangeSearch({ ...searchState, checkOut: e.target.value })}
                className="w-full px-3 py-2 text-xs font-mono tabular-nums bg-white border border-[#CDE0DF] rounded-lg text-[#154366]"
              />
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="bk-guests" className="block text-xs font-semibold text-[#154366] mb-1">
                {lang === 'pt' ? 'Viajantes' : 'Viajeros'}
              </label>
              <select
                id="bk-guests"
                value={searchState.guests}
                onChange={(e) => onChangeSearch({ ...searchState, guests: Number(e.target.value) })}
                className="w-full px-3 py-2 text-xs font-semibold bg-white border border-[#CDE0DF] rounded-lg text-[#154366]"
              >
                {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                  <option key={n} value={n}>
                    {n} {lang === 'pt' ? (n === 1 ? 'hóspede' : 'hóspedes') : n === 1 ? 'viajero' : 'viajeros'}
                  </option>
                ))}
              </select>
            </div>

            {/* Season Period Selector: Regular vs Pico */}
            <div className="lg:col-span-4">
              <span className="block text-xs font-semibold text-[#154366] mb-1">
                {lang === 'pt' ? 'Período Tarifário 2026–2027' : 'Período Tarifario 2026–2027'}
              </span>
              <div className="grid grid-cols-2 gap-1 p-1 bg-white border border-[#CDE0DF] rounded-lg">
                <button
                  type="button"
                  onClick={() => onChangeSearch({ ...searchState, isPeak: false })}
                  className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    !searchState.isPeak
                      ? 'bg-[#154366] text-white'
                      : 'text-[#31556E] hover:bg-[#ECF8F6]'
                  }`}
                >
                  {lang === 'pt' ? 'Alta Regular' : 'Alta Regular'}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeSearch({ ...searchState, isPeak: true })}
                  className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    searchState.isPeak
                      ? 'bg-[#154366] text-white'
                      : 'text-[#31556E] hover:bg-[#ECF8F6]'
                  }`}
                >
                  {lang === 'pt' ? 'Pico / Feriados' : 'Pico / Feriados'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-2">
              <span className="block text-xs font-semibold text-[#154366] mb-1">Pet Friendly</span>
              <button
                type="button"
                onClick={() => onChangeSearch({ ...searchState, hasPet: !searchState.hasPet })}
                className={`w-full py-2 px-3 text-xs font-semibold rounded-lg border transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  searchState.hasPet
                    ? 'bg-[#187770] text-white border-[#187770]'
                    : 'bg-white text-[#154366] border-[#CDE0DF] hover:border-[#187770]'
                }`}
              >
                <PawPrint className="w-3.5 h-3.5" />
                {searchState.hasPet ? '+ R$ 150' : lang === 'pt' ? 'Sem pet' : 'Sin pet'}
              </button>
            </div>
          </div>

          {/* Live Pricing Engine Rule Readout */}
          <div className="mt-4 pt-3.5 border-t border-[#DDEAE9] flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#154366]">
              <span className="font-bold">
                {lang === 'pt' ? activePricingMeta.tierLabelPt : activePricingMeta.tierLabelEs}
              </span>
              <span aria-hidden="true" className="text-[#85CDC7]">·</span>
              <span className="font-mono tabular-nums text-[#31556E]">
                {activePricingMeta.nights}{' '}
                {lang === 'pt'
                  ? activePricingMeta.nights === 1
                    ? 'noite'
                    : 'noites'
                  : activePricingMeta.nights === 1
                    ? 'noche'
                    : 'noches'}{' '}
                ({activePricingMeta.daysInAdvance}d {lang === 'pt' ? 'de antecedência' : 'de anticipación'})
              </span>
              {activePricingMeta.discountPercent > 0 && (
                <>
                  <span aria-hidden="true" className="text-[#85CDC7]">·</span>
                  <span className="font-bold text-[#187770]">
                    {lang === 'pt'
                      ? `Desconto estadia longa aplicado: -${activePricingMeta.discountPercent}%`
                      : `Descuento estadía larga aplicado: -${activePricingMeta.discountPercent}%`}
                  </span>
                </>
              )}
            </div>

            <span className="text-[#496A80]">
              {lang === 'pt'
                ? '5% (3–4n) · 10% (5–6n) · 15% (7+n) sobre Tarifa Mínima Regular'
                : '5% (3–4n) · 10% (5–6n) · 15% (7+n) sobre Tarifa Mínima Regular'}
            </span>
          </div>
        </div>

        {/* Strategic Lulú Room Recommender Strip inside Booking Engine */}
        <div className="mb-7 p-4 rounded-2xl bg-[#FEF9E3] border border-[#F5C518]/75 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <img
              src="/src/assets/images/lulu_maritaca_1796863469284.jpg"
              alt="Lulú recomenda sua suíte"
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-xl object-cover shrink-0 border border-[#F5C518]"
            />
            <div>
              <p className="text-xs font-bold text-[#154366]">
                {lang === 'pt'
                  ? `Sugestão da Lulú para ${searchState.guests} ${searchState.guests === 1 ? 'hóspede' : 'hóspedes'}:`
                  : `Sugerencia de Lulú para ${searchState.guests} ${searchState.guests === 1 ? 'viajero' : 'viajeros'}:`}
              </p>
              <p className="text-xs sm:text-sm text-[#31556E] mt-0.5">
                {lang === 'pt' ? luluRecommendation.reasonPt : luluRecommendation.reasonEs}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setBookingSuite(luluRecommendation.suite)}
            className="px-4 py-2 text-xs font-bold text-[#154366] bg-[#F5C518] hover:bg-[#E5B509] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'pt'
              ? `Reservar ${luluRecommendation.suite.name}`
              : `Reservar ${luluRecommendation.suite.name}`}
          </button>
        </div>

        {/* Category & Amenity Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3F8F8] rounded-xl border border-[#DDEAE9]">
            {[
              { key: 'all' as const, label: lang === 'pt' ? 'Todas (9)' : 'Todas (9)' },
              { key: 'terreo' as const, label: lang === 'pt' ? 'Térreo sem escadas (4)' : 'Planta baja (4)' },
              { key: 'piscina' as const, label: lang === 'pt' ? 'Frente Piscina (3)' : 'Frente Piscina (3)' },
              { key: 'climatizada' as const, label: lang === 'pt' ? 'Com Ar-Condicionado (2)' : 'Con A/C y Balcón (2)' },
            ].map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setCategoryFilter(cat.key)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  categoryFilter === cat.key
                    ? 'bg-white text-[#154366] shadow-xs'
                    : 'text-[#496A80] hover:text-[#154366]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyAC((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                onlyAC
                  ? 'bg-[#154366] text-white border-[#154366]'
                  : 'bg-white text-[#31556E] border-[#DDEAE9] hover:border-[#85CDC7]'
              }`}
            >
              <Wind className="w-3.5 h-3.5" />
              {lang === 'pt' ? 'Ar-condicionado' : 'Aire acondicionado'}
            </button>
            <button
              type="button"
              onClick={() => setOnlyKitchen((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                onlyKitchen
                  ? 'bg-[#154366] text-white border-[#154366]'
                  : 'bg-white text-[#31556E] border-[#DDEAE9] hover:border-[#85CDC7]'
              }`}
            >
              <ChefHat className="w-3.5 h-3.5" />
              {lang === 'pt' ? 'Cozinha privativa' : 'Cocina privada'}
            </button>
            <button
              type="button"
              onClick={() => setOnlyGroundFloor((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                onlyGroundFloor
                  ? 'bg-[#154366] text-white border-[#154366]'
                  : 'bg-white text-[#31556E] border-[#DDEAE9] hover:border-[#85CDC7]'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              {lang === 'pt' ? 'Sem escadas' : 'Sin escaleras'}
            </button>
          </div>
        </div>

        {/* Last confirmed direct booking banner (persisted in localStorage) */}
        {confirmedBooking && (
          <div className="mb-7 p-4 rounded-xl bg-[#ECF8F6] border border-[#187770]/40 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs sm:text-sm text-[#154366]">
              <span className="font-bold">
                {lang === 'pt' ? 'Última pré-reserva salva:' : 'Última pre-reserva guardada:'}{' '}
                {confirmedBooking.code}
              </span>{' '}
              · {confirmedBooking.suiteName} · {confirmedBooking.checkIn} → {confirmedBooking.checkOut} ·{' '}
              <span className="font-mono font-bold tabular-nums">{formatBRL(confirmedBooking.total)}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setConfirmedBooking(null);
                localStorage.removeItem('sirena_last_booking');
              }}
              className="text-xs font-semibold text-[#187770] hover:underline cursor-pointer"
            >
              {lang === 'pt' ? 'Limpar' : 'Borrar'}
            </button>
          </div>
        )}

        {/* 9 Suites Uniform Booking Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSuites.map(({ suite, pricing, fitsGuests }) => {
            const isHighlighted = highlightedSuiteId === suite.id;
            return (
              <article
                key={suite.id}
                className={`flex flex-col rounded-2xl bg-white border transition-transform duration-200 hover:-translate-y-0.5 overflow-hidden ${
                  isHighlighted
                    ? 'border-[#F5C518] ring-2 ring-[#F5C518]/50'
                    : fitsGuests
                      ? 'border-[#DDEAE9] hover:border-[#85CDC7]'
                      : 'border-[#E6ECEC] opacity-75'
                }`}
              >
                {/* Suite image (4:3 uniform aspect) */}
                <div className="relative aspect-[4/3] bg-[#EBF4FA] overflow-hidden">
                  <img
                    src={suite.photos[0]}
                    alt={`Quarto ${suite.number} — ${suite.name}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0D2B42]/75 to-transparent"
                  />
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                    <span className="text-xs font-semibold">
                      Quarto {suite.number} · {lang === 'pt' ? suite.categoryLabelPt : suite.categoryLabelEs}
                    </span>
                    <span className="font-mono text-xs font-semibold tabular-nums">
                      {lang === 'pt' ? `Até ${suite.capacity}p` : `Hasta ${suite.capacity}p`}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-[#154366] leading-snug">
                        {suite.name}
                      </h3>
                    </div>

                    <p className="text-xs text-[#187770] font-medium mt-1">
                      {lang === 'pt' ? suite.subtitlePt : suite.subtitleEs}
                    </p>

                    {/* Clean unboxed spec metadata */}
                    <div className="mt-3 pt-3 border-t border-[#EDF4F4] space-y-1.5 text-xs text-[#31556E]">
                      <p>
                        <span className="font-semibold text-[#154366]">
                          {lang === 'pt' ? 'Camas:' : 'Camas:'}
                        </span>{' '}
                        {lang === 'pt' ? suite.bedsPt : suite.bedsEs}
                      </p>
                      <p>
                        <span className="font-semibold text-[#154366]">
                          {lang === 'pt' ? 'Clima:' : 'Clima:'}
                        </span>{' '}
                        {lang === 'pt' ? suite.climatePt : suite.climateEs}
                      </p>
                    </div>

                    {!fitsGuests && (
                      <p className="mt-3 text-xs font-medium text-[#9A5B00] bg-[#FEF9E3] px-3 py-1.5 rounded-lg">
                        {lang === 'pt'
                          ? `Capacidade máx. ${suite.capacity} pessoas (sua busca: ${searchState.guests}). Combine com outra suíte.`
                          : `Capacidad máx. ${suite.capacity} personas (tu búsqueda: ${searchState.guests}).`}
                      </p>
                    )}
                  </div>

                  {/* Pricing Footer Block */}
                  <div className="mt-5 pt-4 border-t border-[#EDF4F4]">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <span className="font-mono text-xl font-bold text-[#154366] tabular-nums">
                          {formatBRL(pricing.nightlyFinal)}
                        </span>
                        <span className="text-xs text-[#496A80]">
                          {' '}
                          / {lang === 'pt' ? 'noite' : 'noche'}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#496A80] line-through tabular-nums">
                        OTA {formatBRL(Math.round(pricing.nightlyFinal * 1.2))}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs mt-1">
                      <span className="font-mono font-semibold text-[#187770] tabular-nums">
                        {lang === 'pt' ? 'Total' : 'Total'} {pricing.nights}n:{' '}
                        {formatBRL(pricing.accommodationSubtotal + pricing.petFeeTotal)}
                      </span>
                      <span className="text-[11px] font-semibold text-[#187770]">
                        {lang === 'pt'
                          ? `Economize ${formatBRL(pricing.directSavings)}`
                          : `Ahorra ${formatBRL(pricing.directSavings)}`}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 mt-4">
                      <button
                        type="button"
                        onClick={() => setDetailSuite(suite)}
                        className="px-3 py-2 text-xs font-semibold text-[#154366] bg-[#FAFCFC] hover:bg-[#ECF8F6] border border-[#CDE0DF] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {lang === 'pt' ? 'Ver detalhes' : 'Ver detalles'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setBookingSuite(suite);
                          setFormError('');
                        }}
                        className="px-3 py-2 text-xs font-bold text-[#154366] bg-[#F5C518] hover:bg-[#E5B509] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {lang === 'pt' ? 'Reservar suíte' : 'Reservar suíte'}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Collapsible Official Rate & Specs Comparative Table (Mirroring PDF + Official 2026-2027 Rates) */}
        {showRateTable && (
          <div className="mt-10 rounded-2xl border border-[#CDE0DF] bg-white overflow-hidden">
            <div className="px-5 py-4 bg-[#F3F8F8] border-b border-[#DDEAE9] flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-[#154366]">
                {lang === 'pt'
                  ? 'Tarifário Oficial das 9 Suítes — Alta Temporada 2026–2027 (R$)'
                  : 'Tarifario Oficial de las 9 Suítes — Temporada 2026–2027 (R$)'}
              </h3>
              <span className="text-xs text-[#496A80]">
                {lang === 'pt'
                  ? 'Capacidade total: até 35–37 hóspedes · Wi-Fi, frigobar e banheiro privativo em todas'
                  : 'Capacidad total: hasta 35–37 viajeros · Wi-Fi, frigobar y baño privado en todas'}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#DDEAE9] bg-[#FAFCFC] text-[#496A80]">
                    <th className="py-3 px-4 font-semibold">Unidade</th>
                    <th className="py-3 px-3 font-semibold">Cap.</th>
                    <th className="py-3 px-3 font-semibold">Climatização</th>
                    <th className="py-3 px-3 font-semibold text-right">Reg. Mín (≥15d)</th>
                    <th className="py-3 px-3 font-semibold text-right">Reg. Méd (4–14d)</th>
                    <th className="py-3 px-3 font-semibold text-right">Reg. Máx (0–3d)</th>
                    <th className="py-3 px-3 font-semibold text-right">Pico Mín (≥15d)</th>
                    <th className="py-3 px-3 font-semibold text-right">Pico Méd</th>
                    <th className="py-3 px-4 font-semibold text-right">Pico Máx</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDF4F4] text-[#154366]">
                  {SUITES.map((s) => (
                    <tr key={s.id} className="hover:bg-[#ECF8F6]/50">
                      <td className="py-3 px-4 font-semibold whitespace-nowrap">
                        Quarto {s.number} · {s.name}
                      </td>
                      <td className="py-3 px-3 font-mono tabular-nums">{s.capacity}p</td>
                      <td className="py-3 px-3 text-[#31556E]">
                        {s.hasAC ? 'Ar-condicionado' : 'Ventilador de teto'}
                      </td>
                      <td className="py-3 px-3 font-mono tabular-nums text-right font-semibold text-[#187770]">
                        {formatBRL(s.rates.regularMin)}
                      </td>
                      <td className="py-3 px-3 font-mono tabular-nums text-right">
                        {formatBRL(s.rates.regularMed)}
                      </td>
                      <td className="py-3 px-3 font-mono tabular-nums text-right">
                        {formatBRL(s.rates.regularMax)}
                      </td>
                      <td className="py-3 px-3 font-mono tabular-nums text-right font-semibold">
                        {formatBRL(s.rates.picoMin)}
                      </td>
                      <td className="py-3 px-3 font-mono tabular-nums text-right">
                        {formatBRL(s.rates.picoMed)}
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums text-right">
                        {formatBRL(s.rates.picoMax)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Suite Detail Modal */}
      {detailSuite && (
        <div
          className="fixed inset-0 z-50 bg-[#0D2B42]/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setDetailSuite(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[#DDEAE9] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#DDEAE9] flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <p className="text-xs font-semibold text-[#187770]">
                  Quarto {detailSuite.number} · {lang === 'pt' ? detailSuite.categoryLabelPt : detailSuite.categoryLabelEs}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#154366]">{detailSuite.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setDetailSuite(null)}
                aria-label="Fechar"
                className="p-2 rounded-lg text-[#496A80] hover:bg-[#ECF8F6] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {detailSuite.photos.map((src, i) => (
                  <img
                    key={src + i}
                    src={src}
                    alt={`${detailSuite.name} foto ${i + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-cover rounded-xl border border-[#DDEAE9]"
                  />
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-[#FAFCFC] border border-[#DDEAE9] text-xs">
                <div>
                  <span className="text-[#496A80]">{lang === 'pt' ? 'Capacidade' : 'Capacidad'}</span>
                  <p className="font-semibold text-[#154366] mt-0.5">
                    {detailSuite.capacity} {lang === 'pt' ? 'pessoas' : 'personas'}
                  </p>
                </div>
                <div>
                  <span className="text-[#496A80]">{lang === 'pt' ? 'Climatização' : 'Climatización'}</span>
                  <p className="font-semibold text-[#154366] mt-0.5">
                    {lang === 'pt' ? detailSuite.climatePt : detailSuite.climateEs}
                  </p>
                </div>
                <div className="col-span-2">
                  <span className="text-[#496A80]">{lang === 'pt' ? 'Configuração de camas' : 'Configuración de camas'}</span>
                  <p className="font-semibold text-[#154366] mt-0.5">
                    {lang === 'pt' ? detailSuite.bedsPt : detailSuite.bedsEs}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#154366] mb-2">
                  {lang === 'pt' ? 'Equipamentos e diferenciais' : 'Equipamiento y diferenciales'}
                </h4>
                <ul className="space-y-1.5 text-sm text-[#31556E]">
                  {(lang === 'pt' ? detailSuite.featuresPt : detailSuite.featuresEs).map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#187770] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-sm text-[#31556E] bg-[#ECF8F6] p-4 rounded-xl">
                <span className="font-bold text-[#154366]">
                  {lang === 'pt' ? 'Ideal para: ' : 'Ideal para: '}
                </span>
                {lang === 'pt' ? detailSuite.idealForPt : detailSuite.idealForEs}
              </p>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setDetailSuite(null)}
                  className="px-4 py-2.5 text-xs font-semibold text-[#31556E] hover:bg-[#FAFCFC] border border-[#DDEAE9] rounded-lg cursor-pointer"
                >
                  {lang === 'pt' ? 'Voltar' : 'Volver'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const chosen = detailSuite;
                    setDetailSuite(null);
                    setBookingSuite(chosen);
                  }}
                  className="px-5 py-2.5 text-xs font-bold text-[#154366] bg-[#F5C518] hover:bg-[#E5B509] rounded-lg cursor-pointer"
                >
                  {lang === 'pt' ? 'Continuar para reserva direta' : 'Continuar a reserva directa'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Direct Booking Checkout Modal (Booking.com style contiguous checkout) */}
      {bookingSuite && activeCheckoutPricing && (
        <div
          className="fixed inset-0 z-50 bg-[#0D2B42]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setBookingSuite(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto border border-[#DDEAE9] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#DDEAE9] flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <p className="text-xs font-semibold text-[#187770]">
                  {lang === 'pt'
                    ? 'Reserva Direta Sirena Ilhabela · Sem taxas de intermediação'
                    : 'Reserva Directa Sirena Ilhabela · Sin comisiones de intermediación'}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#154366]">
                  Quarto {bookingSuite.number} — {bookingSuite.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setBookingSuite(null)}
                aria-label="Fechar reserva"
                className="p-2 rounded-lg text-[#496A80] hover:bg-[#ECF8F6] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left: Guest details + Optional Sirena Trip Add-ons */}
              <form onSubmit={handleConfirmDirectBooking} className="lg:col-span-7 space-y-5">
                {/* Summary strip */}
                <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-[#FAFCFC] border border-[#DDEAE9] text-xs">
                  <div>
                    <span className="text-[#496A80] flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#187770]" />
                      Check-in
                    </span>
                    <p className="font-mono font-bold text-[#154366] tabular-nums mt-0.5">
                      {searchState.checkIn}
                    </p>
                  </div>
                  <div>
                    <span className="text-[#496A80] flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#187770]" />
                      Check-out
                    </span>
                    <p className="font-mono font-bold text-[#154366] tabular-nums mt-0.5">
                      {searchState.checkOut}
                    </p>
                  </div>
                  <div>
                    <span className="text-[#496A80] flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-[#187770]" />
                      {lang === 'pt' ? 'Hóspedes' : 'Viajeros'}
                    </span>
                    <p className="font-bold text-[#154366] mt-0.5">
                      {searchState.guests} {searchState.hasPet ? '+ Pet' : ''}
                    </p>
                  </div>
                </div>

                {/* Optional Add-ons: Sirena Trip & Breakfast */}
                <div>
                  <h4 className="text-sm font-bold text-[#154366] mb-2.5">
                    {lang === 'pt'
                      ? 'Personalize sua estadia (Opcional)'
                      : 'Personaliza tu estadía (Opcional)'}
                  </h4>

                  <div className="space-y-2">
                    <label className="flex items-center justify-between gap-3 p-3 rounded-xl border border-[#DDEAE9] hover:border-[#85CDC7] cursor-pointer">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={searchState.hasPet}
                          onChange={() =>
                            onChangeSearch({ ...searchState, hasPet: !searchState.hasPet })
                          }
                          className="accent-[#187770] w-4 h-4"
                        />
                        <div>
                          <p className="text-xs font-semibold text-[#154366]">
                            {lang === 'pt'
                              ? 'Trazer meu Pet (Taxa única de higienização)'
                              : 'Viajar con mi Pet (Tasa única de higienización)'}
                          </p>
                          <p className="text-[11px] text-[#496A80]">
                            {lang === 'pt'
                              ? 'Amplas áreas externas · Não permitido na piscina e refeitório'
                              : 'Amplias áreas verdes · No permitido en piscina y comedor'}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-bold text-[#154366] tabular-nums shrink-0">
                        + R$ 150
                      </span>
                    </label>

                    <label className="flex items-center justify-between gap-3 p-3 rounded-xl border border-[#DDEAE9] hover:border-[#85CDC7] cursor-pointer">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={wantBreakfastInfo}
                          onChange={() => setWantBreakfastInfo((v) => !v)}
                          className="accent-[#187770] w-4 h-4"
                        />
                        <div>
                          <p className="text-xs font-semibold text-[#154366]">
                            {lang === 'pt'
                              ? 'Consultar Café da Manhã opcional'
                              : 'Consultar Desayuno opcional'}
                          </p>
                          <p className="text-[11px] text-[#496A80]">
                            {lang === 'pt'
                              ? 'Confirmamos o valor e disponibilidade no atendimento'
                              : 'Confirmamos valor y disponibilidad en tu atención'}
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold text-[#187770] shrink-0">
                        {lang === 'pt' ? 'Sob consulta' : 'A consultar'}
                      </span>
                    </label>

                    {PARTNER_TOURS.slice(0, 3).map((tour) => {
                      const active = preselectedTourIds.includes(tour.id);
                      const tourCost =
                        tour.pricingType === 'per_person'
                          ? tour.pricePerUnit * searchState.guests
                          : tour.pricePerUnit;
                      return (
                        <label
                          key={tour.id}
                          className={`flex items-center justify-between gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#ECF8F6] border-[#187770]'
                              : 'border-[#DDEAE9] hover:border-[#85CDC7]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <input
                              type="checkbox"
                              checked={active}
                              onChange={() => onTogglePreselectedTour(tour.id)}
                              className="accent-[#187770] w-4 h-4"
                            />
                            <div>
                              <p className="text-xs font-semibold text-[#154366]">
                                {lang === 'pt' ? tour.namePt : tour.nameEs}
                              </p>
                              <p className="text-[11px] text-[#496A80]">
                                Quiosque Sirena Trip · {tour.priceRangeLabel}
                              </p>
                            </div>
                          </div>
                          <span className="font-mono text-xs font-bold text-[#154366] tabular-nums shrink-0">
                            + {formatBRL(tourCost)}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Guest form */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-sm font-bold text-[#154366]">
                    {lang === 'pt' ? 'Seus dados para pré-reserva' : 'Tus datos para la pre-reserva'}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="guest-name" className="block text-xs font-medium text-[#31556E] mb-1">
                        {lang === 'pt' ? 'Nome completo *' : 'Nombre completo *'}
                      </label>
                      <input
                        id="guest-name"
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder={lang === 'pt' ? 'Ex.: Mariana Silva' : 'Ej.: Mariana Silva'}
                        className="w-full px-3 py-2 text-sm border border-[#CDE0DF] rounded-lg text-[#154366] focus:outline-none focus:border-[#187770]"
                      />
                    </div>
                    <div>
                      <label htmlFor="guest-phone" className="block text-xs font-medium text-[#31556E] mb-1">
                        WhatsApp *
                      </label>
                      <input
                        id="guest-phone"
                        type="tel"
                        required
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="(12) 99999-9999"
                        className="w-full px-3 py-2 text-sm border border-[#CDE0DF] rounded-lg text-[#154366] focus:outline-none focus:border-[#187770]"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="guest-email" className="block text-xs font-medium text-[#31556E] mb-1">
                      E-mail *
                    </label>
                    <input
                      id="guest-email"
                      type="email"
                      required
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="seuemail@exemplo.com"
                      className="w-full px-3 py-2 text-sm border border-[#CDE0DF] rounded-lg text-[#154366] focus:outline-none focus:border-[#187770]"
                    />
                  </div>
                  <div>
                    <label htmlFor="guest-notes" className="block text-xs font-medium text-[#31556E] mb-1">
                      {lang === 'pt'
                        ? 'Horário previsto da balsa ou pedidos especiais'
                        : 'Hora estimada de la balsa o pedidos especiales'}
                    </label>
                    <textarea
                      id="guest-notes"
                      rows={2}
                      value={guestNotes}
                      onChange={(e) => setGuestNotes(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-[#CDE0DF] rounded-lg text-[#154366] focus:outline-none focus:border-[#187770]"
                    />
                  </div>
                </div>

                {formError && <p className="text-xs font-semibold text-red-600">{formError}</p>}

                <button
                  type="submit"
                  className="w-full py-3 px-4 text-sm font-bold text-[#154366] bg-[#F5C518] hover:bg-[#E5B509] rounded-xl transition-colors cursor-pointer"
                >
                  {lang === 'pt'
                    ? 'Gerar código de pré-reserva direta'
                    : 'Generar código de pre-reserva directa'}
                </button>
              </form>

              {/* Right: Contiguous Price Breakdown & Instant WhatsApp/Email Finalization */}
              <div className="lg:col-span-5">
                <div className="p-5 rounded-2xl bg-[#FAFCFC] border border-[#CDE0DF] space-y-4 sticky top-20">
                  <div className="flex items-center gap-3 pb-4 border-b border-[#DDEAE9]">
                    <img
                      src={bookingSuite.photos[0]}
                      alt={bookingSuite.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div>
                      <p className="font-display text-base font-bold text-[#154366]">
                        {bookingSuite.name}
                      </p>
                      <p className="text-xs text-[#496A80]">
                        {lang === 'pt' ? activeCheckoutPricing.tierLabelPt : activeCheckoutPricing.tierLabelEs}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2.5 text-xs text-[#31556E]">
                    <div className="flex justify-between">
                      <span>
                        {formatBRL(activeCheckoutPricing.nightlyBase)} × {activeCheckoutPricing.nights}{' '}
                        {lang === 'pt' ? 'noites' : 'noches'}
                      </span>
                      <span className="font-mono font-semibold tabular-nums text-[#154366]">
                        {formatBRL(activeCheckoutPricing.nightlyBase * activeCheckoutPricing.nights)}
                      </span>
                    </div>

                    {activeCheckoutPricing.discountPercent > 0 && (
                      <div className="flex justify-between text-[#187770] font-semibold">
                        <span>
                          {lang === 'pt'
                            ? `Desconto estadia longa (-${activeCheckoutPricing.discountPercent}%)`
                            : `Descuento estadía larga (-${activeCheckoutPricing.discountPercent}%)`}
                        </span>
                        <span className="font-mono tabular-nums">
                          -{' '}
                          {formatBRL(
                            activeCheckoutPricing.nightlyBase * activeCheckoutPricing.nights -
                              activeCheckoutPricing.accommodationSubtotal
                          )}
                        </span>
                      </div>
                    )}

                    {searchState.hasPet && (
                      <div className="flex justify-between">
                        <span>{lang === 'pt' ? 'Taxa Pet Friendly (única)' : 'Tasa Pet Friendly (única)'}</span>
                        <span className="font-mono font-semibold tabular-nums text-[#154366]">
                          {formatBRL(activeCheckoutPricing.petFeeTotal)}
                        </span>
                      </div>
                    )}

                    {selectedToursTotal > 0 && (
                      <div className="flex justify-between">
                        <span>Quiosque Sirena Trip ({preselectedTourIds.length})</span>
                        <span className="font-mono font-semibold tabular-nums text-[#154366]">
                          {formatBRL(selectedToursTotal)}
                        </span>
                      </div>
                    )}

                    <div className="pt-3 border-t border-[#DDEAE9] flex items-baseline justify-between">
                      <span className="text-sm font-bold text-[#154366]">
                        {lang === 'pt' ? 'Total direto estimado' : 'Total directo estimado'}
                      </span>
                      <span className="font-mono text-2xl font-bold text-[#154366] tabular-nums">
                        {formatBRL(grandTotal)}
                      </span>
                    </div>

                    <div className="p-3 rounded-lg bg-[#ECF8F6] text-[#187770] flex items-start gap-2">
                      <Info className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        {lang === 'pt'
                          ? `Você economiza ${formatBRL(activeCheckoutPricing.directSavings)} comparado ao preço publicado em Airbnb/Booking (+20% OTA).`
                          : `Ahorras ${formatBRL(activeCheckoutPricing.directSavings)} frente a Airbnb/Booking (+20% OTA).`}
                      </span>
                    </div>
                  </div>

                  {confirmedBooking && (
                    <div className="p-3.5 rounded-xl bg-[#FEF9E3] border border-[#F5C518] text-xs text-[#154366]">
                      <p className="font-bold flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-[#D99B00]" />
                        {lang === 'pt'
                          ? `Pré-reserva ${confirmedBooking.code} registrada!`
                          : `¡Pre-reserva ${confirmedBooking.code} registrada!`}
                      </p>
                      <p className="mt-1 text-[#31556E]">
                        {lang === 'pt'
                          ? 'Envie agora pelo WhatsApp ou E-mail abaixo para nossa equipe bloquear sua suíte.'
                          : 'Envía ahora por WhatsApp o Email abajo para que nuestro equipo bloquee tu suíte.'}
                      </p>
                    </div>
                  )}

                  <div className="space-y-2 pt-2">
                    <a
                      href={`https://wa.me/${SIRENA_CONTACT.whatsappNumber}?text=${buildWhatsAppMessage()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#187770] hover:bg-[#13605A] text-white text-xs font-bold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      {lang === 'pt'
                        ? 'Finalizar no WhatsApp (12) 99147-1776'
                        : 'Finalizar en WhatsApp (12) 99147-1776'}
                    </a>
                    <a
                      href={`mailto:${SIRENA_CONTACT.email}?subject=${encodeURIComponent(
                        `Reserva Direta Sirena Ilhabela — ${bookingSuite.name}`
                      )}&body=${buildWhatsAppMessage()}`}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white hover:bg-[#ECF8F6] text-[#154366] border border-[#CDE0DF] text-xs font-semibold transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      {lang === 'pt'
                        ? `Enviar para ${SIRENA_CONTACT.email}`
                        : `Enviar a ${SIRENA_CONTACT.email}`}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
