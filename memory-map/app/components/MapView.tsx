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
  const mapRef = useRef<MapLibreMap | null>(null);
  const markerRef = useRef<Marker | null>(null);

  useEffect(() => {
    const container = mapContainer.current;

    // 現在地がまだ取得できていなければ、地図を作らない
    if (!container || !center) return;

    if (!mapRef.current) {
      // 初回だけ地図を作る
      mapRef.current = new MapLibreMap({
        container,
        style: "https://demotiles.maplibre.org/style.json",
        center,
        zoom: 5,
      });

      markerRef.current = new Marker({ color: "#2563eb" })
        .setLngLat(center)
        .addTo(mapRef.current);
    } else {
      // center が変わったら、地図とマーカーを移動する
      mapRef.current.setCenter(center);
      markerRef.current?.setLngLat(center);
    }
  }, [center]);

  useEffect(() => {
    // MapView が画面から外れるとき地図を片付ける
    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, []);

  return (
    <div
      ref={mapContainer}
      style={{ width: "100%", height: "100%" }}
    />
  );
}