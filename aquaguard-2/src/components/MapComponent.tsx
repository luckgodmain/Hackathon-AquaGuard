"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Droplets } from "lucide-react";

// Dynamically import react-leaflet to avoid SSR issues
const MapContainer = dynamic(
  () => import("react-leaflet").then((m) => m.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((m) => m.TileLayer),
  { ssr: false }
);
const MarkerComponent = dynamic(
  () => import("react-leaflet").then((m) => m.Marker),
  { ssr: false }
);
const Popup = dynamic(() => import("react-leaflet").then((m) => m.Popup), {
  ssr: false,
});

export interface MapMarker {
  id: string;
  lat: number;
  lng: number;
  label: string;
  value?: string;
  color?: string;
}

interface MapComponentProps {
  center?: [number, number];
  zoom?: number;
  markers?: MapMarker[];
  height?: string;
}

function LoadingPlaceholder({ height }: { height: string }) {
  return (
    <div
      className="rounded-xl bg-navy-light flex items-center justify-center animate-pulse"
      style={{ height }}
    >
      <div className="flex flex-col items-center gap-3 text-muted">
        <Droplets className="h-8 w-8 text-cyan-accent/40 animate-bounce" />
        <span className="text-sm">Loading map…</span>
      </div>
    </div>
  );
}

export default function MapComponent({
  center = [20, 0],
  zoom = 2,
  markers = [],
  height = "500px",
}: MapComponentProps) {
  const [leaflet, setLeaflet] = useState<typeof import("leaflet") | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Import leaflet CSS & module on client only
    import("leaflet/dist/leaflet.css");
    import("leaflet").then((L) => {
      setLeaflet(L);
      setReady(true);
    });
  }, []);

  if (!ready || !leaflet) {
    return <LoadingPlaceholder height={height} />;
  }

  const createIcon = (color: string = "#06b6d4") =>
    leaflet.divIcon({
      className: "",
      iconSize: [24, 24],
      iconAnchor: [12, 12],
      popupAnchor: [0, -14],
      html: `
        <div style="
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: ${color};
          border: 2px solid rgba(255,255,255,0.9);
          box-shadow: 0 0 10px ${color}66, 0 2px 8px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <div style="
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: white;
          "></div>
        </div>
      `,
    });

  return (
    <div className="rounded-xl overflow-hidden border border-white/5" style={{ height }}>
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom
        zoomControl
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markers.map((marker) => (
          <MarkerComponent
            key={marker.id}
            position={[marker.lat, marker.lng]}
            icon={createIcon(marker.color)}
          >
            <Popup>
              <div className="text-sm">
                <p className="font-semibold text-cyan-light">{marker.label}</p>
                {marker.value && (
                  <p className="text-slate-300 mt-1">{marker.value}</p>
                )}
              </div>
            </Popup>
          </MarkerComponent>
        ))}
      </MapContainer>
    </div>
  );
}
