"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowUpDown } from "lucide-react";
import PageHero from "@/components/PageHero";
import SourceBadge from "@/components/SourceBadge";
import { countryWaterData } from "@/lib/water-data";
import type { MapMarker } from "@/components/MapComponent";

const MapComponent = dynamic(() => import("@/components/MapComponent"), {
  ssr: false,
});

const coords: Record<string, [number, number]> = {
  AFG: [33.9, 67.7],
  ALB: [41.1, 20.1],
  DZA: [28.0, 1.6],
  AGO: [-11.2, 17.8],
  ARG: [-38.4, -63.6],
  AUS: [-25.2, 133.7],
  BGD: [23.7, 90.3],
  BRA: [-14.2, -51.9],
  CAN: [56.1, -106.3],
  CHN: [35.8, 104.1],
  EGY: [26.8, 30.8],
  ETH: [9.1, 40.5],
  FRA: [46.2, 2.2],
  DEU: [51.1, 10.4],
  IND: [20.6, 78.9],
  IDN: [-0.8, 113.9],
  JPN: [36.2, 138.2],
  KEN: [-0.02, 37.9],
  MEX: [23.6, -102.5],
  NGA: [9.08, 8.67],
  PAK: [30.3, 69.3],
  ZAF: [-30.5, 22.9],
  GBR: [55.3, -3.4],
  USA: [37.0, -95.7],
};

function getBlueShade(pct: number | null): string {
  if (pct === null) return "#64748b";
  if (pct >= 90) return "#38bdf8";
  if (pct >= 60) return "#0284c7";
  if (pct >= 30) return "#1e40af";
  return "#0a1628";
}

function getBadgeColor(pct: number | null): string {
  if (pct === null) return "bg-slate-100 text-slate-600";
  if (pct >= 90) return "bg-sky-100 text-sky-800";
  if (pct >= 60) return "bg-blue-100 text-blue-800";
  if (pct >= 30) return "bg-amber-100 text-amber-800";
  return "bg-red-100 text-red-800";
}

export default function GlobalCleanWaterAccessPage() {
  const [sortAsc, setSortAsc] = useState(false);

  const sorted = [...countryWaterData].sort((a, b) => {
    const av = a.safelyManagedDrinkingWater ?? -1;
    const bv = b.safelyManagedDrinkingWater ?? -1;
    return sortAsc ? av - bv : bv - av;
  });

  const markers: MapMarker[] = countryWaterData
    .filter((c) => coords[c.iso3])
    .map((c) => {
      const [lat, lng] = coords[c.iso3];
      const affected =
        c.population && c.safelyManagedDrinkingWater !== null
          ? Math.round(
              c.population * ((100 - c.safelyManagedDrinkingWater) / 100)
            ).toLocaleString()
          : "Unavailable";
      return {
        id: c.iso3,
        lat,
        lng,
        label: c.country,
        value: `Drinking Water: ${
          c.safelyManagedDrinkingWater !== null
            ? `${c.safelyManagedDrinkingWater}%`
            : "Data unavailable"
        } · Est. without safely managed: ${affected} · Year: ${c.year} · ${
          c.source
        }`,
        color: getBlueShade(c.safelyManagedDrinkingWater),
      };
    });

  return (
    <div className="flex flex-col">
      <PageHero
        badge="WHO/UNICEF JMP Data"
        title="GLOBAL CLEAN WATER MAP"
        subtitle="Country-level safely managed drinking-water coverage using published WHO/UNICEF Joint Monitoring Programme estimates."
      />

      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white rounded-2xl p-4 border border-border shadow-sm">
            <MapComponent
              center={[20, 10]}
              zoom={2}
              markers={markers}
              height="480px"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-2 text-xs text-muted">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#38bdf8]" /> 90–100%
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#0284c7]" /> 60–89%
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#1e40af]" /> 30–59%
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#0a1628]" /> &lt;30%
                </span>
              </div>
              <SourceBadge type="international" label="WHO/UNICEF JMP 2024" />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
            <div className="p-5 border-b border-border flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-foreground">
                Country Drinking-Water & Sanitation Coverage
              </h2>
              <button
                onClick={() => setSortAsc(!sortAsc)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border text-xs font-semibold hover:bg-sky-pale transition-colors"
              >
                <ArrowUpDown className="h-3.5 w-3.5" />
                Sort by Coverage ({sortAsc ? "Low → High" : "High → Low"})
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-sky-pale text-xs uppercase text-muted border-b border-border">
                  <tr>
                    <th className="px-5 py-3">Country</th>
                    <th className="px-5 py-3">Safely Managed Drinking Water</th>
                    <th className="px-5 py-3">Safely Managed Sanitation</th>
                    <th className="px-5 py-3">Year</th>
                    <th className="px-5 py-3">Source</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {sorted.map((c) => (
                    <tr key={c.iso3} className="hover:bg-slate-50">
                      <td className="px-5 py-3.5 font-semibold text-foreground">
                        {c.country}
                      </td>
                      <td className="px-5 py-3.5">
                        {c.safelyManagedDrinkingWater !== null ? (
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-bold ${getBadgeColor(
                              c.safelyManagedDrinkingWater
                            )}`}
                          >
                            {c.safelyManagedDrinkingWater}%
                          </span>
                        ) : (
                          <span className="text-xs text-muted">
                            Data unavailable for this indicator.
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-muted">
                        {c.safelyManagedSanitation !== null
                          ? `${c.safelyManagedSanitation}%`
                          : "Data unavailable"}
                      </td>
                      <td className="px-5 py-3.5 text-muted">{c.year}</td>
                      <td className="px-5 py-3.5">
                        <SourceBadge type="international" label={c.source} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
