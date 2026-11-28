"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Loader2,
  ExternalLink,
  AlertCircle,
  BarChart3,
  Database,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import PageHero from "@/components/PageHero";
import SourceBadge from "@/components/SourceBadge";

interface Observation {
  id: string;
  location: string;
  station: string;
  date: string;
  parameter: string;
  value: string | number;
  unit: string;
  organization: string;
  source: string;
  originalUrl?: string;
}

const US_STATES = [
  { code: "06", name: "California" },
  { code: "36", name: "New York" },
  { code: "48", name: "Texas" },
  { code: "12", name: "Florida" },
  { code: "17", name: "Illinois" },
  { code: "53", name: "Washington" },
  { code: "08", name: "Colorado" },
  { code: "13", name: "Georgia" },
  { code: "25", name: "Massachusetts" },
  { code: "39", name: "Ohio" },
  { code: "42", name: "Pennsylvania" },
  { code: "51", name: "Virginia" },
];

const PARAMETERS = [
  "pH",
  "Temperature, water",
  "Dissolved oxygen (DO)",
  "Turbidity",
  "Nitrate",
  "Specific conductance",
];

function ExplorerContent() {
  const searchParams = useSearchParams();
  const initialSite = searchParams.get("siteid") || "";

  const [statecode, setStatecode] = useState("06");
  const [siteid, setSiteid] = useState(initialSite);
  const [parameter, setParameter] = useState("pH");
  const [startDateLo, setStartDateLo] = useState("01-01-2024");
  const [startDateHi, setStartDateHi] = useState("12-31-2024");
  const [results, setResults] = useState<Observation[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [page, setPage] = useState(1);
  const perPage = 12;

  const runSearch = async (overrideSite?: string) => {
    setLoading(true);
    setError(null);
    setHasSearched(true);
    setPage(1);

    try {
      const params = new URLSearchParams({
        characteristicName: parameter,
        startDateLo,
        startDateHi,
      });
      const activeSite = overrideSite !== undefined ? overrideSite : siteid;
      if (activeSite.trim()) {
        params.set("siteid", activeSite.trim());
      } else if (statecode) {
        params.set("statecode", statecode);
      }

      const res = await fetch(`/api/water-quality?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to retrieve observations.");
        setResults([]);
        setTotal(0);
      } else {
        setResults(data.results || []);
        setTotal(data.total || 0);
      }
    } catch {
      setError("Network error while contacting the Water Quality Portal.");
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialSite) {
      runSearch(initialSite);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSite]);

  const numericChartData = results
    .filter((r) => !isNaN(Number(r.value)) && r.date)
    .slice(0, 20)
    .map((r) => ({
      date: r.date,
      value: Number(r.value),
      unit: r.unit,
    }))
    .reverse();

  const totalPages = Math.max(1, Math.ceil(results.length / perPage));
  const paginated = results.slice((page - 1) * perPage, page * perPage);

  return (
    <section className="py-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Filter Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runSearch();
          }}
          className="bg-white rounded-2xl p-6 border border-border shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
        >
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              U.S. State
            </label>
            <select
              value={statecode}
              onChange={(e) => setStatecode(e.target.value)}
              disabled={Boolean(siteid.trim())}
              className="w-full px-3 py-2.5 rounded-xl border border-border bg-white text-sm disabled:opacity-50"
            >
              {US_STATES.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              Parameter
            </label>
            <select
              value={parameter}
              onChange={(e) => setParameter(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-border bg-white text-sm"
            >
              {PARAMETERS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              Station ID (Optional)
            </label>
            <input
              type="text"
              value={siteid}
              onChange={(e) => setSiteid(e.target.value)}
              placeholder="e.g. USGS-01646500"
              className="w-full px-3 py-2.5 rounded-xl border border-border bg-white text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              Start Date (MM-DD-YYYY)
            </label>
            <input
              type="text"
              value={startDateLo}
              onChange={(e) => setStartDateLo(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-border bg-white text-sm"
            />
          </div>

          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-foreground mb-1.5">
                End Date
              </label>
              <input
                type="text"
                value={startDateHi}
                onChange={(e) => setStartDateHi(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-white text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="self-end px-5 py-2.5 rounded-xl bg-marine text-white font-semibold text-sm hover:bg-marine-light transition-colors flex items-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
              Query
            </button>
          </div>
        </form>

        {/* Error */}
        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-center gap-3 text-sm text-red-700">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Chart */}
        {numericChartData.length > 1 && (
          <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-marine" />
                <h2 className="text-lg font-bold text-foreground">
                  Historical Measurements — {parameter}
                </h2>
              </div>
              <span className="text-xs text-muted">
                Showing {numericChartData.length} numeric observations · Source:
                EPA/USGS Water Quality Portal
              </span>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={numericChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Results */}
        {!hasSearched ? (
          <div className="bg-white rounded-2xl p-12 border border-border text-center">
            <Database className="h-10 w-10 text-ocean mx-auto mb-3" />
            <h3 className="text-lg font-bold text-foreground">
              Query Live Water-Quality Observations
            </h3>
            <p className="text-sm text-muted mt-1 max-w-md mx-auto">
              Select a U.S. state or USGS station ID and parameter above, then
              click Query to fetch verified records from the Water Quality
              Portal.
            </p>
          </div>
        ) : loading ? (
          <div className="bg-white rounded-2xl p-12 border border-border text-center">
            <Loader2 className="h-8 w-8 text-ocean animate-spin mx-auto mb-3" />
            <p className="text-sm text-muted">
              Fetching verified records from EPA/USGS Water Quality Portal...
            </p>
          </div>
        ) : results.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 border border-border text-center">
            <SourceBadge
              type="unavailable"
              label="No Verified Measurement Available"
            />
            <p className="mt-3 text-base font-semibold text-foreground">
              No verified measurement is currently available for this location
              and filter combination.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm text-muted">
              <span>
                Displaying {results.length} of {total.toLocaleString()} matching
                observations
              </span>
              <span>
                Page {page} of {totalPages}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {paginated.map((obs) => (
                <div
                  key={obs.id}
                  className="bg-white rounded-2xl p-5 border border-border shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <SourceBadge
                        type="verified"
                        label="Verified Monitoring Record"
                      />
                      <span className="text-xs font-mono text-muted">
                        {obs.date}
                      </span>
                    </div>
                    <h3 className="font-bold text-foreground text-base">
                      {obs.parameter}
                    </h3>
                    <div className="mt-2 text-2xl font-extrabold text-marine">
                      {obs.value}{" "}
                      <span className="text-sm font-medium text-muted">
                        {obs.unit}
                      </span>
                    </div>
                    <dl className="mt-4 space-y-1.5 text-xs text-muted">
                      <div>
                        <dt className="inline font-semibold text-foreground">
                          Location:{" "}
                        </dt>
                        <dd className="inline">{obs.location}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-foreground">
                          Station:{" "}
                        </dt>
                        <dd className="inline font-mono">{obs.station}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-foreground">
                          Organization:{" "}
                        </dt>
                        <dd className="inline">{obs.organization}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-foreground">
                          Source:{" "}
                        </dt>
                        <dd className="inline">{obs.source}</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border">
                    <a
                      href={obs.originalUrl || "https://www.waterqualitydata.us/"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-marine hover:text-ocean"
                    >
                      View Original Record{" "}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center gap-2 pt-4">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 rounded-lg border border-border bg-white text-sm font-medium disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 rounded-lg border border-border bg-white text-sm font-medium disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default function WaterQualityExplorerPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="Search Monitoring Data"
        title="Water Quality Explorer"
        subtitle="Filter verified EPA/USGS Water Quality Portal observations by state, station, parameter, and date range."
      />
      <Suspense
        fallback={
          <div className="p-12 text-center text-muted">
            Loading explorer...
          </div>
        }
      >
        <ExplorerContent />
      </Suspense>
    </div>
  );
}
