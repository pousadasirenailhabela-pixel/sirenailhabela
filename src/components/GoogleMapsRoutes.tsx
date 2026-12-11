import { useEffect, useRef, useState } from 'react';
import {
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useMap,
  useMapsLibrary,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { Navigation, Layers, Loader2, Route as RouteIcon } from 'lucide-react';
import type { IslandSpot } from '../data/ilhaData';
import type { Lang } from './Navbar';

// Mandatory AI Studio Google Maps Platform attribution ID
const GMP_ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];
const SIRENA_ADDRESS = 'R. Benedito Bento de Souza, 161 - Água Branca, Ilhabela - SP, 11630-000, Brasil';
const BALSA_ORIGIN = 'Balsa de Ilhabela, Barra Velha, Ilhabela - SP, Brasil';
const ILHABELA_DEFAULT_CENTER = { lat: -23.8165, lng: -45.3592 };

function checkQuotaError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err ?? '');
  if (
    msg.includes('429') ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('Quota')
  ) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    return true;
  }
  return false;
}

interface RouteMetrics {
  distanceKm: string;
  durationMin: number;
  startLatLng?: google.maps.LatLngLiteral;
  endLatLng?: google.maps.LatLngLiteral;
}

type ComputeRoutesPromise = ReturnType<typeof google.maps.routes.Route.computeRoutes>;

interface RouteLayerProps {
  origin: string | google.maps.LatLngLiteral;
  destination: string | google.maps.LatLngLiteral;
  strokeColor?: string;
  onComputed?: (metrics: RouteMetrics) => void;
  onError?: (msg: string) => void;
}

function serializeEndpoint(ep: string | google.maps.LatLngLiteral): string {
  if (typeof ep === 'string') return ep.trim();
  return `${ep.lat.toFixed(5)},${ep.lng.toFixed(5)}`;
}

/**
 * Modern Routes API renderer using useMapsLibrary('routes') and Route.computeRoutes().
 * Uses refs for polylines & in-flight deduplication to avoid StrictMode retry loops.
 */
function ModernRouteLayer({
  origin,
  destination,
  strokeColor = '#154366',
  onComputed,
  onError,
}: RouteLayerProps) {
  const map = useMap();
  const routesLib = useMapsLibrary('routes');

  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: ComputeRoutesPromise } | null>(null);

  const originRef = useRef(origin);
  const destinationRef = useRef(destination);
  const onComputedRef = useRef(onComputed);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    originRef.current = origin;
    destinationRef.current = destination;
    onComputedRef.current = onComputed;
    onErrorRef.current = onError;
  });

  const originKey = serializeEndpoint(origin);
  const destKey = serializeEndpoint(destination);

  useEffect(() => {
    if (!map || !routesLib || !originKey || !destKey) return;

    const requestKey = `${originKey}=>${destKey}`;
    if (lastFetchedKeyRef.current === requestKey) {
      polylinesRef.current.forEach((p) => {
        if (p.getMap() !== map) p.setMap(map);
      });
      return;
    }

    let cancelled = false;
    let activePromise: ComputeRoutesPromise;

    if (inFlightRef.current?.key === requestKey) {
      activePromise = inFlightRef.current.promise;
    } else {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastFetchedKeyRef.current = null;

      // Uses Routes API JS SDK wrapper (Route.computeRoutes) per Zero-Legacy Mandate
      // https://developers.google.com/maps/documentation/javascript/routes?utm_campaign=gmp_mcp_codeassist_v1_aistudio
      const request: google.maps.routes.ComputeRoutesRequest = {
        origin: originRef.current,
        destination: destinationRef.current,
        travelMode: 'DRIVING',
        fields: ['path', 'distanceMeters', 'durationMillis', 'viewport'],
      };

      activePromise = routesLib.Route.computeRoutes(request);
      inFlightRef.current = { key: requestKey, promise: activePromise };
    }

    activePromise
      .then((res) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) inFlightRef.current = null;
        lastFetchedKeyRef.current = requestKey;

        const primaryRoute = res?.routes?.[0];
        if (!primaryRoute) {
          onErrorRef.current?.('Rota não encontrada no momento.');
          return;
        }

        const newPolylines = primaryRoute.createPolylines();
        newPolylines.forEach((poly: google.maps.Polyline) => {
          poly.setOptions({
            strokeColor,
            strokeOpacity: 0.92,
            strokeWeight: 5.5,
          });
          poly.setMap(map);
        });
        polylinesRef.current = newPolylines;

        if (primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport, 48);
        }

        const pathPoints = primaryRoute.path ?? [];
        const toLiteral = (
          pt: google.maps.LatLng | google.maps.LatLngLiteral | undefined
        ): google.maps.LatLngLiteral | undefined => {
          if (!pt) return undefined;
          const lat = typeof pt.lat === 'function' ? pt.lat() : pt.lat;
          const lng = typeof pt.lng === 'function' ? pt.lng() : pt.lng;
          return { lat, lng };
        };

        onComputedRef.current?.({
          distanceKm: ((primaryRoute.distanceMeters ?? 3800) / 1000).toFixed(1).replace('.', ','),
          durationMin: Math.max(1, Math.round((primaryRoute.durationMillis ?? 540000) / 60000)),
          startLatLng: toLiteral(pathPoints[0]),
          endLatLng: toLiteral(pathPoints[pathPoints.length - 1]),
        });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) inFlightRef.current = null;
        lastFetchedKeyRef.current = requestKey;
        checkQuotaError(err);
        onErrorRef.current?.('Não foi possível calcular a rota ao vivo.');
      });

    return () => {
      cancelled = true;
    };
  }, [map, routesLib, originKey, destKey, strokeColor]);

  useEffect(() => {
    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, []);

  return null;
}

interface FerryGoogleMapProps {
  lang: Lang;
  onResolvedSirena?: (pos: google.maps.LatLngLiteral) => void;
}

export function FerryGoogleMap({ lang, onResolvedSirena }: FerryGoogleMapProps) {
  const [mapTypeId, setMapTypeId] = useState<'roadmap' | 'hybrid'>('roadmap');
  const [routeMetrics, setRouteMetrics] = useState<RouteMetrics | null>(null);
  const [routeError, setRouteError] = useState<string | null>(null);

  return (
    <div className="relative w-full h-[350px] sm:h-[390px] bg-[#E3F2F1]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={ILHABELA_DEFAULT_CENTER}
        defaultZoom={14}
        mapTypeId={mapTypeId}
        gestureHandling="cooperative"
        streetViewControl={false}
        mapTypeControl={false}
        fullscreenControl={true}
        internalUsageAttributionIds={GMP_ATTRIBUTION_IDS}
        className="w-full h-full"
      >
        <ModernRouteLayer
          origin={BALSA_ORIGIN}
          destination={SIRENA_ADDRESS}
          strokeColor="#154366"
          onComputed={(metrics) => {
            setRouteMetrics(metrics);
            setRouteError(null);
            if (metrics.endLatLng && onResolvedSirena) {
              onResolvedSirena(metrics.endLatLng);
            }
          }}
          onError={(err) => setRouteError(err)}
        />

        {routeMetrics?.startLatLng && (
          <AdvancedMarker
            position={routeMetrics.startLatLng}
            title="Balsa de Ilhabela (Barra Velha)"
          >
            <Pin
              background="#187770"
              borderColor="#FFFFFF"
              glyphColor="#FFFFFF"
              glyphText="B"
              scale={1.05}
            />
          </AdvancedMarker>
        )}

        {routeMetrics?.endLatLng && (
          <AdvancedMarker
            position={routeMetrics.endLatLng}
            title="Sirena Ilhabela · R. Benedito Bento de Souza, 161"
          >
            <Pin
              background="#F5C518"
              borderColor="#154366"
              glyphColor="#154366"
              glyphText="S"
              scale={1.2}
            />
          </AdvancedMarker>
        )}
      </GoogleMap>

      {/* Clean floating map overlay bar */}
      <div className="absolute top-3 left-3 right-14 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-xs border border-[#CDE0DF] shadow-xs text-xs text-[#154366] flex items-center gap-2">
          <Navigation className="w-3.5 h-3.5 text-[#187770]" />
          {routeMetrics ? (
            <span className="font-mono font-semibold tabular-nums">
              {routeMetrics.distanceKm} km · ~{routeMetrics.durationMin} min{' '}
              <span className="font-sans font-normal text-[#496A80]">
                ({lang === 'pt' ? 'Rota ao vivo' : 'Ruta en vivo'})
              </span>
            </span>
          ) : routeError ? (
            <span className="text-[#496A80]">3,8 km · 9–11 min</span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[#496A80]">
              <Loader2 className="w-3 h-3 animate-spin" />
              {lang === 'pt' ? 'Calculando rota real...' : 'Calculando ruta real...'}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMapTypeId((prev) => (prev === 'roadmap' ? 'hybrid' : 'roadmap'))}
          className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 hover:bg-[#ECF8F6] border border-[#CDE0DF] shadow-xs text-xs font-semibold text-[#154366] cursor-pointer"
        >
          <Layers className="w-3.5 h-3.5 text-[#187770]" />
          {mapTypeId === 'roadmap'
            ? lang === 'pt'
              ? 'Satélite'
              : 'Satélite'
            : lang === 'pt'
              ? 'Mapa'
              : 'Mapa'}
        </button>
      </div>
    </div>
  );
}

interface IlhabelaSpotGoogleMapProps {
  lang: Lang;
  activeSpot: IslandSpot;
  sirenaPosition: google.maps.LatLngLiteral | null;
}

interface SpotPlaceControllerProps {
  activeSpot: IslandSpot;
  sirenaPosition: google.maps.LatLngLiteral | null;
  lang: Lang;
  showDrivingRoute: boolean;
  onSpotLocated: (spotId: string, pos: google.maps.LatLngLiteral, address?: string) => void;
  onStatusChange: (loading: boolean, msg: string | null) => void;
}

function SpotPlaceLocator({
  activeSpot,
  lang,
  onSpotLocated,
  onStatusChange,
}: SpotPlaceControllerProps) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');

  // Session dictionary cache using plain Record (never shadows global Map)
  const cacheRef = useRef<Record<string, { pos: google.maps.LatLngLiteral; address?: string }>>({});
  const lastQueriedIdRef = useRef<string | null>(null);
  const onSpotLocatedRef = useRef(onSpotLocated);
  const onStatusChangeRef = useRef(onStatusChange);

  useEffect(() => {
    onSpotLocatedRef.current = onSpotLocated;
    onStatusChangeRef.current = onStatusChange;
  });

  const spotId = activeSpot.id;
  const spotQuery = `${activeSpot.name}, Ilhabela, SP, Brasil`;

  useEffect(() => {
    if (!map || !placesLib || !spotId) return;

    const cached = cacheRef.current[spotId];
    if (cached) {
      onSpotLocatedRef.current(spotId, cached.pos, cached.address);
      map.panTo(cached.pos);
      map.setZoom(13);
      onStatusChangeRef.current(false, null);
      return;
    }

    if (lastQueriedIdRef.current === spotId) return;

    let cancelled = false;
    onStatusChangeRef.current(true, null);

    // Modern Places API (New): Place.searchByText()
    // https://developers.google.com/maps/documentation/javascript/place-search?utm_campaign=gmp_mcp_codeassist_v1_aistudio
    placesLib.Place.searchByText({
      textQuery: spotQuery,
      fields: ['location', 'displayName', 'formattedAddress'],
      locationBias: {
        center: ILHABELA_DEFAULT_CENTER,
        radius: 20000,
      },
      maxResultCount: 1,
    })
      .then((res) => {
        if (cancelled) return;
        lastQueriedIdRef.current = spotId;
        const first = res?.places?.[0];
        if (first?.location) {
          const pos = { lat: first.location.lat(), lng: first.location.lng() };
          const address = first.formattedAddress ?? undefined;
          cacheRef.current[spotId] = { pos, address };
          onSpotLocatedRef.current(spotId, pos, address);
          map.panTo(pos);
          map.setZoom(13);
          onStatusChangeRef.current(false, null);
        } else {
          onStatusChangeRef.current(
            false,
            lang === 'pt'
              ? 'Localização aproximada no mapa de Ilhabela.'
              : 'Ubicación aproximada en el mapa de Ilhabela.'
          );
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastQueriedIdRef.current = spotId;
        checkQuotaError(err);
        onStatusChangeRef.current(
          false,
          lang === 'pt'
            ? 'Usando visualização geral de Ilhabela.'
            : 'Mostrando vista general de Ilhabela.'
        );
      });

    return () => {
      cancelled = true;
    };
  }, [map, placesLib, spotId, spotQuery, lang]);

  return null;
}

export function IlhabelaSpotGoogleMap({
  lang,
  activeSpot,
  sirenaPosition,
}: IlhabelaSpotGoogleMapProps) {
  const [mapTypeId, setMapTypeId] = useState<'roadmap' | 'hybrid'>('hybrid');
  const [resolvedSpot, setResolvedSpot] = useState<{
    id: string;
    pos: google.maps.LatLngLiteral;
    address?: string;
  } | null>(null);
  const [loadingSpot, setLoadingSpot] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [showRoute, setShowRoute] = useState(false);
  const [liveRouteMetrics, setLiveRouteMetrics] = useState<RouteMetrics | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, markerInstance] = useAdvancedMarkerRef();

  // Reset route when switching spots so user triggers Routes API on demand (saves quota)
  useEffect(() => {
    setShowRoute(false);
    setLiveRouteMetrics(null);
    setInfoOpen(true);
  }, [activeSpot.id]);

  const pinBg =
    activeSpot.category === 'beach'
      ? '#187770'
      : activeSpot.category === 'waterfall'
        ? '#2E7D52'
        : '#D99B00';

  return (
    <div className="relative w-full h-[440px] sm:h-[490px] bg-[#CBEAE8]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={sirenaPosition ?? ILHABELA_DEFAULT_CENTER}
        defaultZoom={12}
        mapTypeId={mapTypeId}
        gestureHandling="cooperative"
        streetViewControl={false}
        mapTypeControl={false}
        fullscreenControl={true}
        internalUsageAttributionIds={GMP_ATTRIBUTION_IDS}
        className="w-full h-full"
      >
        <SpotPlaceLocator
          activeSpot={activeSpot}
          sirenaPosition={sirenaPosition}
          lang={lang}
          showDrivingRoute={showRoute}
          onSpotLocated={(id, pos, address) => setResolvedSpot({ id, pos, address })}
          onStatusChange={(loading, msg) => {
            setLoadingSpot(loading);
            setStatusNotice(msg);
          }}
        />

        {/* Sirena Ilhabela HQ Marker */}
        <AdvancedMarker
          position={sirenaPosition ?? ILHABELA_DEFAULT_CENTER}
          title="Sirena Ilhabela · Água Branca"
        >
          <Pin
            background="#F5C518"
            borderColor="#154366"
            glyphColor="#154366"
            glyphText="S"
            scale={1.15}
          />
        </AdvancedMarker>

        {/* Active Beach / Waterfall / Secret Point Marker from Places API (New) */}
        {resolvedSpot && resolvedSpot.id === activeSpot.id && (
          <>
            <AdvancedMarker
              ref={markerRef}
              position={resolvedSpot.pos}
              title={activeSpot.name}
              onClick={() => setInfoOpen(true)}
            >
              <Pin background={pinBg} borderColor="#FFFFFF" glyphColor="#FFFFFF" scale={1.15} />
            </AdvancedMarker>

            {infoOpen && markerInstance && (
              <InfoWindow
                anchor={markerInstance}
                maxWidth={230}
                onCloseClick={() => setInfoOpen(false)}
              >
                <div className="p-0.5 text-[#154366]">
                  <p className="font-sans text-xs font-bold leading-snug">{activeSpot.name}</p>
                  <p className="font-mono text-[11px] text-[#187770] font-semibold mt-0.5">
                    {activeSpot.distanceKm.toFixed(1).replace('.', ',')} km · {activeSpot.driveTime}
                  </p>
                  {liveRouteMetrics && (
                    <p className="text-[11px] text-[#31556E] mt-1">
                      Google Maps: {liveRouteMetrics.distanceKm} km (~{liveRouteMetrics.durationMin} min)
                    </p>
                  )}
                </div>
              </InfoWindow>
            )}
          </>
        )}

        {/* On-demand driving route from Sirena Ilhabela to selected spot */}
        {showRoute && resolvedSpot && resolvedSpot.id === activeSpot.id && activeSpot.accessType !== 'Barco' && (
          <ModernRouteLayer
            origin={sirenaPosition ?? SIRENA_ADDRESS}
            destination={resolvedSpot.pos}
            strokeColor="#187770"
            onComputed={(metrics) => setLiveRouteMetrics(metrics)}
          />
        )}
      </GoogleMap>

      {/* Top Controls Overlay */}
      <div className="absolute top-3 left-3 right-14 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          {activeSpot.accessType !== 'Barco' && resolvedSpot?.id === activeSpot.id && (
            <button
              type="button"
              onClick={() => setShowRoute(true)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold shadow-xs transition-colors cursor-pointer whitespace-nowrap ${
                showRoute
                  ? 'bg-[#187770] text-white'
                  : 'bg-[#F5C518] hover:bg-[#E5B509] text-[#154366]'
              }`}
            >
              <RouteIcon className="w-3.5 h-3.5" />
              {showRoute && liveRouteMetrics
                ? `${liveRouteMetrics.distanceKm} km · ~${liveRouteMetrics.durationMin} min`
                : lang === 'pt'
                  ? 'Traçar rota do Sirena'
                  : 'Trazar ruta desde Sirena'}
            </button>
          )}

          {loadingSpot && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 border border-[#CDE0DF] text-xs text-[#31556E]">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#187770]" />
              {lang === 'pt' ? 'Localizando...' : 'Ubicando...'}
            </span>
          )}

          {!loadingSpot && statusNotice && (
            <span className="px-3 py-1.5 rounded-lg bg-white/95 border border-[#CDE0DF] text-xs text-[#496A80]">
              {statusNotice}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMapTypeId((prev) => (prev === 'hybrid' ? 'roadmap' : 'hybrid'))}
          className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 hover:bg-[#ECF8F6] border border-[#CDE0DF] shadow-xs text-xs font-semibold text-[#154366] cursor-pointer"
        >
          <Layers className="w-3.5 h-3.5 text-[#187770]" />
          {mapTypeId === 'hybrid'
            ? lang === 'pt'
              ? 'Ver Mapa'
              : 'Ver Mapa'
            : lang === 'pt'
              ? 'Satélite'
              : 'Satélite'}
        </button>
      </div>
    </div>
  );
}
