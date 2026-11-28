"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AlertCircle, Map, Globe, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import SourceBadge from "@/components/SourceBadge";
import { sampleMonitoringStations } from "@/lib/water-quality-api";
import { countryWaterData } from "@/lib/water-data";
import type { MapMarker } from "@/components/MapComponent";

const MapComponent = dynamic(() => import("@/components/MapComponent"), {
  ssr: false,
});

const countryCoords: Record<string, [number, number]> = {
  USA: [38.9, -97.0],
  IND: [21.0, 78.0],
  BRA: [-14.2, -51.9],
  CHN: [35.8, 104.2],
  NGA: [9.1, 8.7],
  ETH: [9.1, 40.5],
  KEN: [-0.02, 37.9],
  ZAF: [-30.6, 22.9],
  GBR: [55.3, -3.4],
  DEU: [51.2, 10.4],
  FRA: [46.2, 2.2],
  JPN: [36.2, 138.3],
  AUS: [-25.3, 133.8],
  CAN: [56.1, -106.3],
  BGD: [23.7, 90.4],
  PAK: [30.4, 69.3],
  IDN: [-0.8, 113.9],
  EGY: [26.8, 30.8],
  MEX: [23.6, -102.6],
  PER: [-9.2, -75.0],
};

function getCoverageColor(pct: number | null): string {
  if (pct === null) return "#64748b";
  if (pct >= 90) return "#0ea5e9";
  if (pct >= 60) return "#38bdf8";
  if (pct >= 30) return "#0284c7";
  return "#0c2d6b";
}

export default function GlobalMapPage() {
  const [tab, setTab] = useState<"monitoring" | "access">("monitoring");

  const monitoringMarkers: MapMarker[] = sampleMonitoringStations.map((s) => ({
    id: s.id,
    lat: s.lat,
    lng: s.lon,
    label: s.name,
    value: `Station ID: ${s.id} · Org: ${s.org} · Source: EPA/USGS Water Quality Portal`,
    color: "#06b6d4",
  }));

  const accessMarkers: MapMarker[] = countryWaterData
    .filter((c) => countryCoords[c.iso3])
    .map((c) => {
      const [lat, lng] = countryCoords[c.iso3];
      return {
        id: c.iso3,
        lat,
        lng,
        label: c.country,
        value: `Safely Managed Drinking Water: ${
          c.safelyManagedDrinkingWater !== null
            ? `${c.safelyManagedDrinkingWater}%`
            : "Data unavailable for this indicator"
        } (${c.year}) · Source: ${c.source}`,
        color: getCoverageColor(c.safelyManagedDrinkingWater),
      };
    });

  return (
    <div className="flex flex-col">
      <PageHero
        badge="Interactive Map"
        title="GLOBAL WATER WATCH"
        subtitle="Explore verified monitoring station locations and country-level safely managed drinking-water coverage."
      />

      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Tabs + Secondary Link */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex rounded-xl bg-white p-1 border border-border shadow-sm">
              <button
                onClick={() => setTab("monitoring")}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  tab === "monitoring"
                    ? "bg-marine text-white"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <Map className="h-4 w-4" />
                Monitoring Stations
              </button>
              <button
                onClick={() => setTab("access")}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  tab === "access"
                    ? "bg-marine text-white"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <Globe className="h-4 w-4" />
                Global Clean Water Access
              </button>
            </div>

            <Link
              href="/global-map/access"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-marine hover:text-ocean"
            >
              Open Full Clean Water Access Table{" "}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Map */}
          <div className="bg-white rounded-2xl p-4 border border-border shadow-sm">
            <MapComponent
              center={tab === "monitoring" ? [39, -95] : [20, 10]}
              zoom={tab === "monitoring" ? 4 : 2}
              markers={tab === "monitoring" ? monitoringMarkers : accessMarkers}
              height="520px"
            />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-2 text-xs text-muted">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-cyan-accent inline-block" />
                  Verified Monitoring Station
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-ocean inline-block" />
                  WHO/UNICEF JMP Country Coverage
                </span>
              </div>
              {tab === "monitoring" ? (
                <SourceBadge
                  type="verified"
                  label="EPA/USGS Water Quality Portal"
                />
              ) : (
                <SourceBadge type="international" label="WHO/UNICEF JMP 2024" />
              )}
            </div>
          </div>

          {/* Important Accuracy Disclaimer */}
          <div className="bg-sky-pale border border-sky-light rounded-2xl p-5 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-marine shrink-0 mt-0.5" />
            <p className="text-sm text-foreground leading-relaxed">
              <strong>Important:</strong> A monitoring marker represents a
              specific observation or monitoring station. It does{" "}
              <strong>not</strong> mean the entire surrounding city, river, or
              region has that water quality.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
