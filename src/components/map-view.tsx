'use client';

import { useState, useEffect } from 'react';
import {
  APIProvider,
  Map,
  AdvancedMarker,
  InfoWindow,
  useMap,
} from '@vis.gl/react-google-maps';
import { GOOGLE_MAPS_API_KEY } from '@/app/lib/config';
import type { GenerateTripPlanOutput } from '@/ai/flows/generate-trip-plan-flow';

type POI = GenerateTripPlanOutput['dailyPlans'][0]['activities'][0];

type MapViewProps = {
  pois: POI[];
};

function MapViewContent({ pois }: MapViewProps) {
  const map = useMap();
  const [selectedPoi, setSelectedPoi] = useState<POI | null>(null);

  useEffect(() => {
    if (!map || pois.length === 0) return;

    const bounds = new window.google.maps.LatLngBounds();
    pois.forEach((poi) => {
      if (poi.latitude && poi.longitude) {
        bounds.extend({ lat: poi.latitude, lng: poi.longitude });
      }
    });

    if (pois.length > 0) {
        map.fitBounds(bounds, 100);
    }

  }, [map, pois]);

  if (!pois || pois.length === 0) {
    return <div className="flex h-full items-center justify-center bg-muted">No locations to display on map.</div>;
  }

  return (
    <>
      {pois.map(
        (poi) =>
          poi.latitude &&
          poi.longitude && (
            <AdvancedMarker
              key={poi.name}
              position={{ lat: poi.latitude, lng: poi.longitude }}
              onClick={() => setSelectedPoi(poi)}
            />
          )
      )}

      {selectedPoi && selectedPoi.latitude && selectedPoi.longitude && (
        <InfoWindow
          position={{ lat: selectedPoi.latitude, lng: selectedPoi.longitude }}
          onCloseClick={() => setSelectedPoi(null)}
        >
          <div className="p-2">
            <h3 className="font-bold">{selectedPoi.name}</h3>
            <p className="text-sm">{selectedPoi.description}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export default function MapView({ pois }: MapViewProps) {
  if (!GOOGLE_MAPS_API_KEY) {
    return (
      <div className="flex h-full items-center justify-center bg-muted">
        <p className="text-center text-red-500">
          Google Maps API key is not configured.
          <br />
          Please set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in your .env.local file.
        </p>
      </div>
    );
  }

  const center = pois.length > 0 && pois[0].latitude && pois[0].longitude 
    ? { lat: pois[0].latitude, lng: pois[0].longitude } 
    : { lat: 48.8566, lng: 2.3522 };

  return (
    <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
      <Map
        defaultCenter={center}
        defaultZoom={12}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        mapId="wander-ai-map"
      >
        <MapViewContent pois={pois} />
      </Map>
    </APIProvider>
  );
}
