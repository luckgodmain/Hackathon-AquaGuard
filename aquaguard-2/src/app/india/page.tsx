"use client";

import dynamic from "next/dynamic";
import { AlertCircle, Waves } from "lucide-react";
import PageHero from "@/components/PageHero";
import SourceBadge from "@/components/SourceBadge";
import { getCountryData } from "@/lib/water-data";
import type { MapMarker } from "@/components/MapComponent";

const MapComponent = dynamic(() => import("@/components/MapComponent"), {
  ssr: false,
});

const majorIndianRivers = [
  {
    name: "Ganges (Ganga)",
    region: "Uttarakhand, Uttar Pradesh, Bihar, Jharkhand, West Bengal",
    lat: 25.3176,
    lng: 82.9739,
    description:
      "Major Himalayan river basin supporting hundreds of millions of people across northern and eastern India.",
  },
  {
    name: "Yamuna",
    region: "Uttarakhand, Himachal Pradesh, Haryana, Delhi, Uttar Pradesh",
    lat: 28.6139,
    lng: 77.209,
    description:
      "Largest tributary of the Ganges, flowing through Delhi and Agra before joining the Ganges at Prayagraj.",
  },
  {
    name: "Brahmaputra",
    region: "Arunachal Pradesh, Assam",
    lat: 26.1445,
    lng: 91.7362,
    description:
      "Transboundary river system flowing through northeastern India into the Bay of Bengal.",
  },
  {
    name: "Godavari",
    region: "Maharashtra, Telangana, Andhra Pradesh",
    lat: 17.0005,
    lng: 81.804,
    description:
      "India's second-longest river, draining a major portion of the Deccan Plateau.",
  },
  {
    name: "Krishna",
    region: "Maharashtra, Karnataka, Telangana, Andhra Pradesh",
    lat: 16.5062,
    lng: 80.648,
    description:
      "Major east-flowing peninsular river vital for agriculture and municipal supply across southern India.",
  },
  {
    name: "Narmada",
    region: "Madhya Pradesh, Maharashtra, Gujarat",
    lat: 22.17,
    lng: 75.6,
    description:
      "Largest west-flowing peninsular river in India, draining into the Arabian Sea.",
  },
  {
    name: "Kaveri",
    region: "Karnataka, Tamil Nadu",
    lat: 10.7905,
    lng: 78.7047,
    description:
      "Key southern river system supporting irrigation and drinking-water needs in Karnataka and Tamil Nadu.",
  },
  {
    name: "Mahanadi",
    region: "Chhattisgarh, Odisha",
    lat: 20.4625,
    lng: 85.883,
    description:
      "Major river of east-central India flowing through Chhattisgarh and Odisha into the Bay of Bengal.",
  },
];

export default function IndiaWaterWatchPage() {
  const indiaData = getCountryData("India");

  const markers: MapMarker[] = majorIndianRivers.map((r) => ({
    id: r.name,
    lat: r.lat,
    lng: r.lng,
    label: `${r.name} River Basin`,
    value: `${r.region} — River basin reference point. No verified live laboratory measurement is currently integrated for this point.`,
    color: "#0ea5e9",
  }));

  return (
    <div className="flex flex-col">
      <PageHero
        badge="Regional Water Watch"
        title="INDIA WATER WATCH"
        subtitle="Documented drinking-water, sanitation, and hygiene coverage for India alongside major river basins."
      />

      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* India JMP Summary Card */}
          {indiaData && (
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-border shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">
                    India — National WASH Coverage ({indiaData.year})
                  </h2>
                  <p className="text-sm text-muted mt-1">
                    Published national estimates from {indiaData.source}.
                  </p>
                </div>
                <SourceBadge
                  type="international"
                  label={indiaData.source}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="p-5 rounded-xl bg-sky-pale border border-sky-light">
                  <div className="text-3xl font-extrabold text-marine">
                    {indiaData.safelyManagedDrinkingWater}%
                  </div>
                  <div className="text-sm font-semibold text-foreground mt-1">
                    Safely Managed Drinking Water
                  </div>
                </div>
                <div className="p-5 rounded-xl bg-sky-pale border border-sky-light">
                  <div className="text-3xl font-extrabold text-marine">
                    {indiaData.safelyManagedSanitation}%
                  </div>
                  <div className="text-sm font-semibold text-foreground mt-1">
                    Safely Managed Sanitation
                  </div>
                </div>
                <div className="p-5 rounded-xl bg-sky-pale border border-sky-light">
                  <div className="text-3xl font-extrabold text-marine">
                    {indiaData.basicHandwashing}%
                  </div>
                  <div className="text-sm font-semibold text-foreground mt-1">
                    Basic Handwashing Facilities
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Map */}
          <div className="bg-white rounded-2xl p-4 border border-border shadow-sm">
            <MapComponent
              center={[22.5, 79]}
              zoom={5}
              markers={markers}
              height="480px"
            />
          </div>

          {/* Honest Data Availability Notice */}
          <div className="bg-slate-50 border border-border rounded-2xl p-6 flex items-start gap-4">
            <AlertCircle className="h-6 w-6 text-muted shrink-0 mt-0.5" />
            <div>
              <div className="mb-2">
                <SourceBadge
                  type="unavailable"
                  label="No Verified Measurement Available"
                />
              </div>
              <p className="text-sm text-foreground leading-relaxed">
                No verified live laboratory monitoring feed from Indian
                monitoring agencies is currently integrated into this platform.
                AquaGuard does not invent laboratory measurements for Indian
                rivers or cities.
              </p>
            </div>
          </div>

          {/* Major River Systems */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Major Indian River Systems
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {majorIndianRivers.map((river) => (
                <div
                  key={river.name}
                  className="bg-white rounded-2xl p-5 border border-border shadow-sm"
                >
                  <div className="w-9 h-9 rounded-lg bg-sky-light flex items-center justify-center mb-3">
                    <Waves className="h-5 w-5 text-marine" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    {river.name}
                  </h3>
                  <p className="text-xs font-medium text-ocean mt-1">
                    {river.region}
                  </p>
                  <p className="text-sm text-muted mt-2 leading-relaxed">
                    {river.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
