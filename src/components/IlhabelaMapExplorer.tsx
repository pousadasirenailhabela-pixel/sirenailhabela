import { useMemo, useState } from 'react';
import {
  MapPin,
  Search,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  BookmarkPlus,
  BookmarkCheck,
  Car,
  Compass,
  Clock,
  Info,
} from 'lucide-react';
import {
  ISLAND_SPOTS,
  SIRENA_MAP_POINT,
  BALSA_MAP_POINT,
  type SpotCategory,
  type IslandRegion,
  type AccessType,
  type IslandSpot,
} from '../data/ilhaData';
import { IlhabelaSpotGoogleMap } from './GoogleMapsRoutes';
import type { Lang } from './Navbar';

interface IlhabelaMapExplorerProps {
  lang: Lang;
  selectedSpotId: string;
  onSelectSpot: (id: string) => void;
  savedSpotIds: string[];
  onToggleSaveSpot: (id: string) => void;
  hasGoogleMaps: boolean;
  sirenaPosition: google.maps.LatLngLiteral | null;
}

export function IlhabelaMapExplorer({
  lang,
  selectedSpotId,
  onSelectSpot,
  savedSpotIds,
  onToggleSaveSpot,
  hasGoogleMaps,
  sirenaPosition,
}: IlhabelaMapExplorerProps) {
  const [mapMode, setMapMode] = useState<'google' | 'island'>(hasGoogleMaps ? 'google' : 'island');
  const [categoryFilter, setCategoryFilter] = useState<'all' | SpotCategory>('beach');
  const [regionFilter, setRegionFilter] = useState<'Todas' | IslandRegion>('Todas');
  const [accessFilter, setAccessFilter] = useState<'Todos' | AccessType>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });

  const counts = useMemo(
    () => ({
      beach: ISLAND_SPOTS.filter((s) => s.category === 'beach').length,
      waterfall: ISLAND_SPOTS.filter((s) => s.category === 'waterfall').length,
      secret: ISLAND_SPOTS.filter((s) => s.category === 'secret').length,
    }),
    []
  );

  // Closest spots to Sirena Ilhabela (the #1 guest question!)
  const closestQuickPicks = useMemo(
    () =>
      [...ISLAND_SPOTS]
        .filter((s) => s.accessType !== 'Barco')
        .sort((a, b) => a.distanceKm - b.distanceKm)
        .slice(0, 5),
    []
  );

  const filteredSpots = useMemo(() => {
    return ISLAND_SPOTS.filter((spot) => {
      if (categoryFilter !== 'all' && spot.category !== categoryFilter) return false;
      if (regionFilter !== 'Todas' && spot.region !== regionFilter) return false;
      if (accessFilter !== 'Todos' && spot.accessType !== accessFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          spot.name.toLowerCase().includes(q) ||
          spot.region.toLowerCase().includes(q) ||
          spot.highlightEs.toLowerCase().includes(q) ||
          spot.highlightPt.toLowerCase().includes(q)
        );
      }
      return true;
    }).sort((a, b) => a.distanceKm - b.distanceKm);
  }, [categoryFilter, regionFilter, accessFilter, searchQuery]);

  const activeSpot: IslandSpot = useMemo(() => {
    return (
      ISLAND_SPOTS.find((s) => s.id === selectedSpotId) ||
      filteredSpots[0] ||
      ISLAND_SPOTS[0]
    );
  }, [selectedSpotId, filteredSpots]);

  const getPinColor = (cat: SpotCategory) => {
    if (cat === 'beach') return '#187770'; // Aqua Deep
    if (cat === 'waterfall') return '#2E7D52'; // Mata Atlântica Emerald
    return '#D99B00'; // Golden Secret Point
  };

  const handleFocusSpot = (spot: IslandSpot) => {
    onSelectSpot(spot.id);
    if (zoom > 1) {
      setPan({
        x: Math.max(-140, Math.min(140, (280 - spot.mapX) * 0.45)),
        y: Math.max(-160, Math.min(160, (330 - spot.mapY) * 0.45)),
      });
    }
  };

  return (
    <section id="mapa-praias" className="py-16 lg:py-24 bg-[#FAFCFC]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#187770] mb-1.5">
              {lang === 'pt'
                ? '03. Guia Interativo da Ilha · Distâncias reais saindo da Água Branca'
                : '03. Guía Interactiva de la Isla · Distancias reales saliendo de Água Branca'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#154366] leading-tight">
              {lang === 'pt'
                ? 'Qual praia está mais perto do Sirena Ilhabela?'
                : '¿Qué playa está más cerca de Sirena Ilhabela?'}
            </h2>
            <p className="text-sm sm:text-base text-[#31556E] mt-2">
              {lang === 'pt'
                ? 'Explore nossas 26 praias mapeadas, 11 cachoeiras e trilhas e 10 secret points ordenados por distância real saindo da porta da pousada.'
                : 'Explora nuestras 26 playas mapeadas, 11 cascadas y senderos y 10 secret points ordenados por distancia real desde nuestra puerta.'}
            </p>
          </div>

          {/* Saved itinerary indicator */}
          <div className="flex items-center gap-3 bg-white border border-[#DDEAE9] rounded-xl px-4 py-2.5 self-start lg:self-end">
            <BookmarkCheck className="w-4 h-4 text-[#187770]" />
            <span className="text-xs font-semibold text-[#154366] tabular-nums">
              {savedSpotIds.length}{' '}
              {lang === 'pt' ? 'salvos no seu roteiro' : 'guardados en tu itinerario'}
            </span>
          </div>
        </div>

        {/* Quick Answer Bar: Top 5 Closest to Sirena Ilhabela */}
        <div className="mb-8 p-4 rounded-2xl bg-white border border-[#CDE0DF]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs font-bold text-[#154366]">
              {lang === 'pt'
                ? 'Top 5 mais próximos da pousada (fluxo normal):'
                : 'Top 5 más cercanos a la pousada (tráfico normal):'}
            </span>
            <span className="text-xs text-[#496A80]">
              {lang === 'pt'
                ? 'Clique para localizar no mapa'
                : 'Haz clic para ubicar en el mapa'}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {closestQuickPicks.map((spot) => {
              const isSelected = activeSpot.id === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => {
                    setCategoryFilter('all');
                    setRegionFilter('Todas');
                    setAccessFilter('Todos');
                    handleFocusSpot(spot);
                  }}
                  className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#ECF8F6] border-[#187770]'
                      : 'bg-[#FAFCFC] border-[#DDEAE9] hover:border-[#85CDC7]'
                  }`}
                >
                  <p className="text-xs font-bold text-[#154366] truncate">{spot.name}</p>
                  <p className="font-mono text-[11px] text-[#187770] font-semibold tabular-nums mt-1">
                    {spot.distanceKm.toFixed(1).replace('.', ',')} km · {spot.driveTime}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Idealista / Booking-style Split Explorer: Filterable List (Left) + Interactive Island Map (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Panel: Filters + Scrollable Spots List */}
          <div className="lg:col-span-5 bg-white border border-[#DDEAE9] rounded-2xl overflow-hidden flex flex-col">
            {/* Category Tabs */}
            <div className="p-3 bg-[#F3F8F8] border-b border-[#DDEAE9] grid grid-cols-4 gap-1">
              {[
                { key: 'beach' as const, label: lang === 'pt' ? `Praias (${counts.beach})` : `Playas (${counts.beach})` },
                { key: 'waterfall' as const, label: lang === 'pt' ? `Trilhas (${counts.waterfall})` : `Cascadas (${counts.waterfall})` },
                { key: 'secret' as const, label: `Secrets (${counts.secret})` },
                { key: 'all' as const, label: lang === 'pt' ? 'Todos (47)' : 'Todos (47)' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setCategoryFilter(tab.key)}
                  className={`px-2 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap truncate cursor-pointer ${
                    categoryFilter === tab.key
                      ? 'bg-[#154366] text-white'
                      : 'text-[#31556E] hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search & Region/Access filters */}
            <div className="p-3.5 border-b border-[#DDEAE9] space-y-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-[#496A80] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    lang === 'pt'
                      ? 'Buscar praia, cachoeira, snorkel, pôr do sol...'
                      : 'Buscar playa, cascada, snorkel, atardecer...'
                  }
                  className="w-full pl-9 pr-3 py-2 text-sm bg-[#FAFCFC] border border-[#DDEAE9] rounded-lg text-[#154366] focus:outline-none focus:border-[#187770]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <select
                  aria-label="Región"
                  value={regionFilter}
                  onChange={(e) => setRegionFilter(e.target.value as 'Todas' | IslandRegion)}
                  className="px-2.5 py-1.5 text-xs font-medium bg-[#FAFCFC] border border-[#DDEAE9] rounded-lg text-[#154366]"
                >
                  <option value="Todas">{lang === 'pt' ? 'Região: Todas' : 'Región: Todas'}</option>
                  <option value="Centro">Centro / Água Branca</option>
                  <option value="Norte">Norte</option>
                  <option value="Sul">Sul</option>
                  <option value="Leste">Leste (Castelhanos)</option>
                  <option value="Sul/Leste">Sul / Leste</option>
                  <option value="Norte/Leste">Norte / Leste</option>
                </select>

                <select
                  aria-label="Acceso"
                  value={accessFilter}
                  onChange={(e) => setAccessFilter(e.target.value as 'Todos' | AccessType)}
                  className="px-2.5 py-1.5 text-xs font-medium bg-[#FAFCFC] border border-[#DDEAE9] rounded-lg text-[#154366]"
                >
                  <option value="Todos">{lang === 'pt' ? 'Acesso: Todos' : 'Acceso: Todos'}</option>
                  <option value="Asfalto">Asfalto</option>
                  <option value="Trilha">Trilha / Caminata</option>
                  <option value="4x4">Jipe 4x4</option>
                  <option value="Barco">Barco / Flex Boat</option>
                </select>
              </div>
            </div>

            {/* Scrollable Spot List */}
            <div className="divide-y divide-[#EDF4F4] max-h-[540px] overflow-y-auto">
              {filteredSpots.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#496A80]">
                  {lang === 'pt'
                    ? 'Nenhum local encontrado com esses filtros.'
                    : 'No encontramos lugares con esos filtros.'}
                </div>
              ) : (
                filteredSpots.map((spot) => {
                  const selected = activeSpot.id === spot.id;
                  const saved = savedSpotIds.includes(spot.id);
                  return (
                    <div
                      key={spot.id}
                      onClick={() => handleFocusSpot(spot)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleFocusSpot(spot);
                        }
                      }}
                      className={`p-4 transition-colors cursor-pointer ${
                        selected ? 'bg-[#ECF8F6]' : 'hover:bg-[#FAFCFC]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="font-sans text-sm font-bold text-[#154366] leading-snug">
                            {spot.name}
                          </h3>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#496A80] mt-1">
                            <span>{spot.region}</span>
                            <span aria-hidden="true">·</span>
                            <span>{spot.accessType}</span>
                            <span aria-hidden="true">·</span>
                            <span>{spot.difficulty}</span>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <p className="font-mono text-xs font-bold text-[#154366] tabular-nums">
                            {spot.distanceKm.toFixed(1).replace('.', ',')} km
                          </p>
                          <p className="font-mono text-[11px] text-[#187770] tabular-nums">
                            {spot.driveTime}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs text-[#31556E] mt-2 line-clamp-2 leading-relaxed">
                        {lang === 'pt' ? spot.highlightPt : spot.highlightEs}
                      </p>

                      <div className="flex items-center justify-between gap-2 mt-2.5">
                        <span className="text-[11px] text-[#496A80]">
                          {lang === 'pt' ? 'Infra:' : 'Infra:'} {spot.infrastructure}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleSaveSpot(spot.id);
                          }}
                          className={`inline-flex items-center gap-1 text-[11px] font-semibold cursor-pointer ${
                            saved ? 'text-[#187770]' : 'text-[#496A80] hover:text-[#154366]'
                          }`}
                        >
                          {saved ? (
                            <>
                              <BookmarkCheck className="w-3.5 h-3.5" />
                              {lang === 'pt' ? 'No roteiro' : 'En mi ruta'}
                            </>
                          ) : (
                            <>
                              <BookmarkPlus className="w-3.5 h-3.5" />
                              {lang === 'pt' ? 'Salvar' : 'Guardar'}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Panel: Interactive Geographic SVG Map of Ilhabela + Selected Spot Spotlight */}
          <div className="lg:col-span-7 space-y-5 lg:sticky lg:top-20">
            <div className="bg-white border border-[#CDE0DF] rounded-2xl overflow-hidden">
              {/* Map toolbar */}
              <div className="px-4 py-3 border-b border-[#DDEAE9] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#31556E]">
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
                        onClick={() => setMapMode('island')}
                        className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          mapMode === 'island'
                            ? 'bg-[#154366] text-white'
                            : 'text-[#31556E] hover:text-[#154366]'
                        }`}
                      >
                        {lang === 'pt' ? 'Mapa 47 Pontos' : 'Mapa 47 Puntos'}
                      </button>
                    </div>
                  )}

                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#154366]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F5C518] border-2 border-[#154366]" />
                    Sirena
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#187770]" />
                    {lang === 'pt' ? 'Praias' : 'Playas'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#2E7D52]" />
                    {lang === 'pt' ? 'Trilhas' : 'Cascadas'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D99B00]" />
                    Secrets
                  </span>
                </div>

                {mapMode === 'island' && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.min(1.8, Number((z + 0.25).toFixed(2))))}
                      aria-label="Zoom in"
                      className="p-1.5 rounded-lg border border-[#DDEAE9] text-[#154366] hover:bg-[#ECF8F6] cursor-pointer"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setZoom((z) => {
                          const next = Math.max(1, Number((z - 0.25).toFixed(2)));
                          if (next === 1) setPan({ x: 0, y: 0 });
                          return next;
                        });
                      }}
                      aria-label="Zoom out"
                      className="p-1.5 rounded-lg border border-[#DDEAE9] text-[#154366] hover:bg-[#ECF8F6] cursor-pointer"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setZoom(1);
                        setPan({ x: 0, y: 0 });
                      }}
                      aria-label="Reset map"
                      className="p-1.5 rounded-lg border border-[#DDEAE9] text-[#154366] hover:bg-[#ECF8F6] cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {hasGoogleMaps && mapMode === 'google' ? (
                <IlhabelaSpotGoogleMap
                  lang={lang}
                  activeSpot={activeSpot}
                  sirenaPosition={sirenaPosition}
                />
              ) : (
              /* Cartographic Interactive Ilhabela Map */
              <div className="relative bg-[#CBEAE8] h-[440px] sm:h-[490px] overflow-hidden select-none">
                <svg
                  viewBox="0 0 560 660"
                  className="w-full h-full transition-transform duration-200 ease-out"
                  style={{
                    transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                    transformOrigin: 'center center',
                  }}
                  role="img"
                  aria-label="Mapa interativo de Ilhabela com praias, cachoeiras e secret points"
                >
                  {/* Ocean bathymetry rings (Pantone Aqua Splash palette) */}
                  <rect x="0" y="0" width="560" height="660" fill="#BCE3E0" />
                  <ellipse cx="290" cy="340" rx="240" ry="290" fill="#85CDC7" opacity="0.45" />

                  {/* Mainland coast (São Sebastião on the left) */}
                  <path
                    d="M 0 0 L 68 0 C 78 90, 62 170, 54 250 C 48 315, 64 365, 52 440 C 44 510, 26 580, 12 660 L 0 660 Z"
                    fill="#E9EFEF"
                    stroke="#9EC8C5"
                    strokeWidth="1.5"
                  />
                  <text
                    x="22"
                    y="340"
                    fill="#31556E"
                    fontSize="11"
                    fontWeight="600"
                    transform="rotate(-90 22 340)"
                    opacity="0.7"
                  >
                    São Sebastião · Canal
                  </text>

                  {/* Accurate Ilhabela Island silhouette */}
                  <path
                    d="M 262 72
                       C 312 66, 368 88, 396 138
                       C 420 178, 466 196, 480 238
                       C 492 276, 462 308, 456 336
                       C 452 368, 474 405, 444 452
                       C 416 496, 376 530, 326 574
                       C 278 614, 214 622, 168 604
                       C 138 592, 124 554, 112 508
                       C 100 462, 116 410, 130 364
                       C 136 338, 134 300, 146 262
                       C 162 214, 198 152, 232 104
                       C 242 88, 250 74, 262 72 Z"
                    fill="#EBF6EC"
                    stroke="#187770"
                    strokeWidth="2.5"
                  />

                  {/* Parque Estadual Rainforest Mountain Core */}
                  <path
                    d="M 248 148 C 310 142, 374 185, 392 256 C 410 326, 396 420, 336 492 C 282 544, 206 538, 180 468 C 162 414, 186 336, 200 264 C 210 212, 224 152, 248 148 Z"
                    fill="#CBE5D1"
                    opacity="0.75"
                  />

                  {/* Main paved coastal road (West side) */}
                  <path
                    d="M 256 102 C 224 142, 182 204, 162 252 C 146 296, 142 332, 138 355 C 128 408, 114 468, 132 532"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  {/* Estrada Parque de Castelhanos (4x4 unpaved across island) */}
                  <path
                    d="M 146 322 C 212 316, 314 314, 434 324"
                    fill="none"
                    stroke="#D99B00"
                    strokeWidth="2.2"
                    strokeDasharray="5 5"
                  />

                  {/* Region labels */}
                  <text x="276" y="60" fill="#154366" fontSize="11" fontWeight="700" textAnchor="middle">
                    NORTE · Ponta das Canas
                  </text>
                  <text x="466" y="346" fill="#154366" fontSize="10.5" fontWeight="700">
                    LESTE
                  </text>
                  <text x="210" y="636" fill="#154366" fontSize="11" fontWeight="700" textAnchor="middle">
                    SUL · Sepituba & Bonete
                  </text>

                  {/* Ferry Crossing line */}
                  <line
                    x1="60"
                    y1="358"
                    x2={BALSA_MAP_POINT.x}
                    y2={BALSA_MAP_POINT.y}
                    stroke="#154366"
                    strokeWidth="2"
                    strokeDasharray="3 3"
                  />
                  <circle cx={BALSA_MAP_POINT.x} cy={BALSA_MAP_POINT.y} r="5.5" fill="#154366" />
                  <text x={BALSA_MAP_POINT.x - 42} y={BALSA_MAP_POINT.y + 4} fill="#154366" fontSize="9.5" fontWeight="700">
                    Balsa
                  </text>

                  {/* Dynamic Route/Distance Vector from Sirena Ilhabela HQ to Active Spot */}
                  <line
                    x1={SIRENA_MAP_POINT.x}
                    y1={SIRENA_MAP_POINT.y}
                    x2={activeSpot.mapX}
                    y2={activeSpot.mapY}
                    stroke="#154366"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />

                  {/* All filtered pins */}
                  {filteredSpots.map((spot) => {
                    const isSelected = activeSpot.id === spot.id;
                    const color = getPinColor(spot.category);
                    return (
                      <g
                        key={spot.id}
                        onClick={() => handleFocusSpot(spot)}
                        className="cursor-pointer"
                      >
                        {isSelected && (
                          <circle
                            cx={spot.mapX}
                            cy={spot.mapY}
                            r="16"
                            fill="#F5C518"
                            opacity="0.45"
                          />
                        )}
                        <circle
                          cx={spot.mapX}
                          cy={spot.mapY}
                          r={isSelected ? 8.5 : 5.5}
                          fill={isSelected ? '#F5C518' : color}
                          stroke="#FFFFFF"
                          strokeWidth={isSelected ? 2.5 : 1.5}
                        />
                        {isSelected && (
                          <g>
                            <rect
                              x={Math.min(365, Math.max(12, spot.mapX - 75))}
                              y={Math.max(14, spot.mapY - 36)}
                              width="165"
                              height="22"
                              rx="6"
                              fill="#154366"
                            />
                            <text
                              x={Math.min(365, Math.max(12, spot.mapX - 75)) + 82}
                              y={Math.max(14, spot.mapY - 36) + 14}
                              textAnchor="middle"
                              fill="#FFFFFF"
                              fontSize="10"
                              fontWeight="600"
                            >
                              {spot.name.length > 24 ? spot.name.slice(0, 23) + '…' : spot.name}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}

                  {/* Sirena Ilhabela HQ Anchor Pin (always prominent) */}
                  <g>
                    <circle
                      cx={SIRENA_MAP_POINT.x}
                      cy={SIRENA_MAP_POINT.y}
                      r="14"
                      fill="#F5C518"
                      opacity="0.35"
                    />
                    <circle
                      cx={SIRENA_MAP_POINT.x}
                      cy={SIRENA_MAP_POINT.y}
                      r="9"
                      fill="#F5C518"
                      stroke="#154366"
                      strokeWidth="3"
                    />
                    <rect
                      x={SIRENA_MAP_POINT.x + 12}
                      y={SIRENA_MAP_POINT.y - 11}
                      width="96"
                      height="20"
                      rx="5"
                      fill="#154366"
                    />
                    <text
                      x={SIRENA_MAP_POINT.x + 60}
                      y={SIRENA_MAP_POINT.y + 2}
                      textAnchor="middle"
                      fill="#F5C518"
                      fontSize="9.5"
                      fontWeight="700"
                    >
                      Sirena Ilhabela
                    </text>
                  </g>
                </svg>
              </div>
              )}
            </div>

            {/* Selected Spot Detail Card */}
            <div className="bg-white border border-[#CDE0DF] rounded-2xl p-5">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#EDF4F4]">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#187770] mb-1">
                    <span>
                      {activeSpot.category === 'beach'
                        ? lang === 'pt'
                          ? 'Praia'
                          : 'Playa'
                        : activeSpot.category === 'waterfall'
                          ? lang === 'pt'
                            ? 'Cachoeira / Trilha'
                            : 'Cascada / Sendero'
                          : 'Secret Point'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeSpot.region}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeSpot.difficulty}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#154366]">
                    {activeSpot.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleSaveSpot(activeSpot.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    savedSpotIds.includes(activeSpot.id)
                      ? 'bg-[#187770] text-white border-[#187770]'
                      : 'bg-[#FAFCFC] text-[#154366] border-[#DDEAE9] hover:border-[#187770]'
                  }`}
                >
                  {savedSpotIds.includes(activeSpot.id) ? (
                    <>
                      <BookmarkCheck className="w-4 h-4" />
                      {lang === 'pt' ? 'Salvo no meu roteiro' : 'Guardado en mi ruta'}
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="w-4 h-4" />
                      {lang === 'pt' ? 'Adicionar ao roteiro' : 'Agregar a mi ruta'}
                    </>
                  )}
                </button>
              </div>

              {/* Tabular logistics grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-b border-[#EDF4F4]">
                <div>
                  <span className="flex items-center gap-1 text-[11px] text-[#496A80]">
                    <MapPin className="w-3.5 h-3.5 text-[#187770]" />
                    {lang === 'pt' ? 'Distância Sirena' : 'Distancia Sirena'}
                  </span>
                  <p className="font-mono text-sm font-bold text-[#154366] tabular-nums mt-0.5">
                    {activeSpot.distanceKm.toFixed(1).replace('.', ',')} km
                  </p>
                </div>
                <div>
                  <span className="flex items-center gap-1 text-[11px] text-[#496A80]">
                    <Clock className="w-3.5 h-3.5 text-[#187770]" />
                    {lang === 'pt' ? 'Tempo estimado' : 'Tiempo estimado'}
                  </span>
                  <p className="font-mono text-sm font-bold text-[#154366] tabular-nums mt-0.5">
                    {activeSpot.driveTime}
                  </p>
                </div>
                <div>
                  <span className="flex items-center gap-1 text-[11px] text-[#496A80]">
                    <Car className="w-3.5 h-3.5 text-[#187770]" />
                    {lang === 'pt' ? 'Tipo de acesso' : 'Tipo de acceso'}
                  </span>
                  <p className="text-xs font-semibold text-[#154366] mt-0.5">
                    {activeSpot.accessDetail}
                  </p>
                </div>
                <div>
                  <span className="flex items-center gap-1 text-[11px] text-[#496A80]">
                    <Compass className="w-3.5 h-3.5 text-[#187770]" />
                    {lang === 'pt' ? 'Infraestrutura' : 'Infraestructura'}
                  </span>
                  <p className="text-xs font-semibold text-[#154366] mt-0.5">
                    {activeSpot.infrastructure}
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#31556E] leading-relaxed pt-4">
                {lang === 'pt' ? activeSpot.highlightPt : activeSpot.highlightEs}
              </p>

              {(activeSpot.trailLength || activeSpot.monitoringRule) && (
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#187770] font-medium">
                  {activeSpot.trailLength && (
                    <span>
                      {lang === 'pt' ? 'Extensão:' : 'Extensión:'} {activeSpot.trailLength}
                    </span>
                  )}
                  {activeSpot.duration && (
                    <span>
                      {lang === 'pt' ? 'Duração:' : 'Duración:'} {activeSpot.duration}
                    </span>
                  )}
                  {activeSpot.monitoringRule && <span>{activeSpot.monitoringRule}</span>}
                </div>
              )}

              {/* Contextual Lulú insider tip */}
              <div className="mt-4 p-3.5 rounded-xl bg-[#FEF9E3] border border-[#F5C518]/65 flex items-start gap-3">
                <img
                  src="/src/assets/images/lulu_maritaca_1796863469284.jpg"
                  alt="Lulú dica de turismo"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-lg object-cover shrink-0 border border-[#F5C518]"
                />
                <div className="text-xs text-[#31556E] leading-relaxed">
                  <span className="font-bold text-[#154366]">
                    {lang === 'pt' ? 'Dica da Lulú: ' : 'Tip de Lulú: '}
                  </span>
                  {lang === 'pt' ? activeSpot.luluTipPt : activeSpot.luluTipEs}
                </div>
              </div>

              {/* High season logistics note */}
              <div className="mt-3 flex items-start gap-2 text-[11px] text-[#496A80]">
                <Info className="w-3.5 h-3.5 text-[#187770] shrink-0 mt-0.5" />
                <span>
                  {lang === 'pt'
                    ? 'Nota de logística: em alta temporada (dez a fev e feriados), o trânsito na orla pode dobrar no fim da tarde; recomendamos sair para o Sul ou Norte antes das 09h30.'
                    : 'Nota de logística: en alta temporada (dic a feb y feriados), el tráfico en la orla puede duplicarse al atardecer; recomendamos salir hacia el Sur o Norte antes de las 09h30.'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
