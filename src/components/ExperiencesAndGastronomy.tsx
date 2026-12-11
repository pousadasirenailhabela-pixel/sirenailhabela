import { Compass, Utensils, MapPin, Plus, Check, Clock, ArrowRight } from 'lucide-react';
import { READY_ITINERARIES, GASTRONOMY_HUBS } from '../data/ilhaData';
import { PARTNER_TOURS } from '../data/suites';
import type { Lang } from './Navbar';

interface ExperiencesAndGastronomyProps {
  lang: Lang;
  onExploreSpotOnMap: (spotId: string) => void;
  preselectedTourIds: string[];
  onToggleTour: (tourId: string) => void;
  onJumpToBooking: () => void;
}

export function ExperiencesAndGastronomy({
  lang,
  onExploreSpotOnMap,
  preselectedTourIds,
  onToggleTour,
  onJumpToBooking,
}: ExperiencesAndGastronomyProps) {
  return (
    <section id="roteiros" className="py-16 lg:py-24 bg-[#FAFCFC]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part 1: 4 Ready-Made Itineraries departing from Água Branca */}
        <div>
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#187770] mb-1.5">
              {lang === 'pt'
                ? '05. Roteiros Prontos · Saindo da porta do Sirena Ilhabela'
                : '05. Rutas Prontas · Saliendo de la puerta de Sirena Ilhabela'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#154366] leading-tight">
              {lang === 'pt'
                ? '4 circuitos pensados para aproveitar cada dia na ilha'
                : '4 circuitos pensados para aprovechar cada día en la isla'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {READY_ITINERARIES.map((route) => (
              <div
                key={route.id}
                className="bg-white border border-[#DDEAE9] rounded-2xl p-6 flex flex-col justify-between hover:border-[#85CDC7] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#187770] font-semibold mb-2">
                    <span>
                      {lang === 'pt' ? `Roteiro ${route.number}` : `Ruta ${route.number}`} ·{' '}
                      {lang === 'pt' ? route.profilePt : route.profileEs}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#154366] mb-1">
                    {lang === 'pt' ? route.titlePt : route.titleEs}
                  </h3>
                  <p className="text-xs text-[#496A80] flex items-center gap-1.5 mb-4">
                    <Clock className="w-3.5 h-3.5 text-[#187770]" />
                    {lang === 'pt' ? route.durationPt : route.durationEs}
                  </p>

                  <ol className="space-y-2 border-t border-[#EDF4F4] pt-4">
                    {(lang === 'pt' ? route.stopsLabelPt : route.stopsLabelEs).map((stop, idx) => (
                      <li key={stop} className="flex items-start gap-2.5 text-sm text-[#31556E]">
                        <span className="font-mono text-xs font-bold text-[#187770] tabular-nums mt-0.5">
                          0{idx + 1}.
                        </span>
                        <span>{stop}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-5 pt-4 border-t border-[#EDF4F4] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onExploreSpotOnMap(route.spotIds[0])}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#154366] hover:text-[#187770] cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#187770]" />
                    {lang === 'pt' ? 'Ver parada inicial no mapa' : 'Ver primera parada en el mapa'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Quiosque Sirena Trip (Official Partner Tours) */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#187770] mb-1.5">
                {lang === 'pt'
                  ? '06. Quiosque Sirena Trip · Agência própria na pousada'
                  : '06. Quiosque Sirena Trip · Agencia propia en la pousada'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#154366] leading-tight">
                {lang === 'pt'
                  ? 'Passeios 4x4, Flex Boat e trilhas guiadas com saída do Sirena'
                  : 'Paseos 4x4, Flex Boat y senderos guiados saliendo desde Sirena'}
              </h2>
            </div>

            {preselectedTourIds.length > 0 && (
              <button
                type="button"
                onClick={onJumpToBooking}
                className="px-4 py-2.5 text-xs font-bold text-[#154366] bg-[#F5C518] hover:bg-[#E5B509] rounded-xl transition-colors whitespace-nowrap self-start lg:self-end cursor-pointer"
              >
                {lang === 'pt'
                  ? `Ver ${preselectedTourIds.length} passeio(s) no pacote de reserva`
                  : `Ver ${preselectedTourIds.length} paseo(s) en mi reserva`}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PARTNER_TOURS.map((tour) => {
              const selected = preselectedTourIds.includes(tour.id);
              return (
                <div
                  key={tour.id}
                  className={`rounded-2xl bg-white border overflow-hidden flex flex-col justify-between transition-colors ${
                    selected ? 'border-[#187770]' : 'border-[#DDEAE9] hover:border-[#85CDC7]'
                  }`}
                >
                  <div>
                    <div className="aspect-[4/3] bg-[#EBF4FA] overflow-hidden">
                      <img
                        src={tour.image}
                        alt={lang === 'pt' ? tour.namePt : tour.nameEs}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-[11px] font-semibold text-[#187770] mb-1">{tour.duration}</p>
                      <h3 className="font-sans text-sm font-bold text-[#154366] leading-snug mb-2">
                        {lang === 'pt' ? tour.namePt : tour.nameEs}
                      </h3>
                      <p className="text-xs text-[#496A80] leading-relaxed">
                        {lang === 'pt' ? tour.highlightsPt : tour.highlightsEs}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-3 border-t border-[#EDF4F4]">
                    <p className="font-mono text-xs font-bold text-[#154366] tabular-nums mb-3">
                      {tour.priceRangeLabel}
                    </p>
                    <button
                      type="button"
                      onClick={() => onToggleTour(tour.id)}
                      className={`w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        selected
                          ? 'bg-[#187770] text-white border-[#187770]'
                          : 'bg-[#FAFCFC] text-[#154366] border-[#CDE0DF] hover:bg-[#ECF8F6]'
                      }`}
                    >
                      {selected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      {selected
                        ? lang === 'pt'
                          ? 'Incluído no pacote'
                          : 'Incluido en el paquete'
                        : lang === 'pt'
                          ? 'Adicionar à estadia'
                          : 'Agregar a mi estadía'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Part 3: Local Caiçara Gastronomy Guide */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-[#DDEAE9] rounded-2xl p-6 lg:p-8">
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div>
              <p className="text-xs font-semibold text-[#187770] mb-1.5">
                {lang === 'pt'
                  ? '07. Experiências Gastronômicas · Sabores da Ilha'
                  : '07. Experiencias Gastronómicas · Sabores de la Isla'}
              </p>
              <h2 className="font-display text-3xl font-bold text-[#154366] leading-tight mb-3">
                {lang === 'pt'
                  ? 'Da nossa cozinha 24h aos melhores restaurantes caiçaras'
                  : 'De nuestra cocina 24h a los mejores polos gastronómicos'}
              </h2>
              <p className="text-sm text-[#31556E] leading-relaxed">
                {lang === 'pt'
                  ? 'Ficar na Água Branca coloca você a poucos minutos dos polos gastronômicos do Perequê, Itaguaçu e Centro Histórico — além da liberdade de preparar um churrasco no jardim ou pedir no nosso bar 24h.'
                  : 'Alojarte en Água Branca te ubica a minutos de los polos gastronómicos de Perequê, Itaguaçu y la Vila, además de contar con parrillas privadas y nuestro servicio de cocina y bar 24h.'}
              </p>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#DDEAE9] aspect-[4/3]">
              <img
                src="/src/assets/images/ilhabela_gastronomy_caicara_1796863470678.jpg"
                alt="Gastronomia caiçara de Ilhabela com moqueca, peixe grelhado e caipirinha de maracujá"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {GASTRONOMY_HUBS.map((hub) => (
              <div
                key={hub.id}
                className="p-5 rounded-xl bg-[#FAFCFC] border border-[#DDEAE9] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Utensils className="w-4 h-4 text-[#187770]" />
                    <span className="font-mono text-xs font-semibold text-[#187770] tabular-nums">
                      {hub.distanceKm === 0
                        ? lang === 'pt'
                          ? 'No Sirena'
                          : 'En Sirena'
                        : `${hub.distanceKm.toFixed(1).replace('.', ',')} km · ${hub.driveTime}`}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#154366] mb-2">{hub.name}</h3>
                  <p className="text-xs text-[#31556E] leading-relaxed mb-3">
                    {lang === 'pt' ? hub.vibePt : hub.vibeEs}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E6EFEF] text-xs">
                  <p className="font-semibold text-[#154366]">
                    {lang === 'pt' ? 'Destaque:' : 'Imperdibles:'}{' '}
                    <span className="font-normal text-[#496A80]">
                      {lang === 'pt' ? hub.signatureDishesPt : hub.signatureDishesEs}
                    </span>
                  </p>
                  <p className="text-[11px] text-[#187770] font-medium mt-1.5 flex items-center gap-1">
                    <Compass className="w-3 h-3" />
                    {lang === 'pt' ? hub.bestTimePt : hub.bestTimeEs}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
