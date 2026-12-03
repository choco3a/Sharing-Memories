"use client";

import { useEffect, useRef } from "react";
import {
  Map as MapLibreMap,
  Marker,
  setWorkerUrl,
} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

setWorkerUrl(
  new URL(
    "maplibre-gl/dist/maplibre-gl-worker.mjs",
    import.meta.url
  ).toString()
);

type MapViewProps = {
  center: [number, number] | null;
};

export default function MapView({ center }: MapViewProps) {
  const mapContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mapContainer.current;
    if (!container) return;

    let map: MapLibreMap | null = null;
    let cancelled = false;

    function showMap(center: [number, number]) {
    const container = mapContainer.current;

    if (cancelled || !container) return;

    map = new MapLibreMap({
      container,
      style: "https://demotiles.maplibre.org/style.json",
      center,
      zoom: 15,
    });

  new Marker({ color: "#2563eb" })
    .setLngLat(center)
    .addTo(map);
}

    const fallbackCenter: [number, number] = [139.7671, 35.6812];

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          showMap([
            position.coords.longitude,
            position.coords.latitude,
          ]);
        },
        () => showMap(fallbackCenter)
      );
    } else {
      showMap(fallbackCenter);
    }

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return (
    <div
      ref={mapContainer}
      style={{ width: "100%", height: "100%" }}
    />
  );
}