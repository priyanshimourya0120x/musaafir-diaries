"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { TripCard } from "@/components/trips/TripCard";
import { getStartingPrice } from "@/lib/format";
import type { Destination, DepartureBatch, Trip } from "@/types/cms";

interface TripsExplorerProps {
  trips: Trip[];
  destinations: Destination[];
  batches: DepartureBatch[];
}

export function TripsExplorer({
  trips,
  destinations,
  batches,
}: TripsExplorerProps) {
  const searchParams = useSearchParams();
  const initialDest = searchParams.get("destination") ?? "all";

  const [destination, setDestination] = useState(initialDest);
  const [durationFilter, setDurationFilter] = useState<"all" | "short" | "medium" | "long">("all");
  const [monthFilter, setMonthFilter] = useState<string>("all");
  const [budgetMax, setBudgetMax] = useState<number>(30000);

  const availableMonths = useMemo(() => {
    const months = new Set<string>();
    for (const b of batches) {
      if (b.status !== "closed") {
        months.add(b.startDate.slice(0, 7)); // YYYY-MM
      }
    }
    return Array.from(months).sort();
  }, [batches]);

  const filteredTrips = useMemo(() => {
    return trips.filter((trip) => {
      if (destination !== "all" && trip.destinationSlug !== destination) {
        return false;
      }

      if (durationFilter === "short" && trip.durationDays > 4) return false;
      if (
        durationFilter === "medium" &&
        (trip.durationDays < 5 || trip.durationDays > 6)
      )
        return false;
      if (durationFilter === "long" && trip.durationDays < 7) return false;

      const minPrice = getStartingPrice(trip).amount;
      if (minPrice > budgetMax) return false;

      if (monthFilter !== "all") {
        const hasBatchInMonth = batches.some(
          (b) =>
            b.tripSlug === trip.slug &&
            b.startDate.startsWith(monthFilter) &&
            b.status !== "closed"
        );
        if (!hasBatchInMonth) return false;
      }

      return true;
    });
  }, [trips, destination, durationFilter, monthFilter, budgetMax, batches]);

  const hasActiveFilters =
    destination !== "all" ||
    durationFilter !== "all" ||
    monthFilter !== "all" ||
    budgetMax < 30000;

  const resetFilters = () => {
    setDestination("all");
    setDurationFilter("all");
    setMonthFilter("all");
    setBudgetMax(30000);
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-hairline border-t-2 border-t-terracotta/50 bg-[#fcfaf5] p-5 sm:rounded-3xl sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
            <SlidersHorizontal className="h-3.5 w-3.5 text-pine" />
            Browse the trip index
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-medium text-terracotta hover:underline"
            >
              <X className="h-3.5 w-3.5" />
              Reset filters
            </button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label
              htmlFor="filter-destination"
              className="mb-1.5 block text-xs font-medium text-ink-muted"
            >
              Destination
            </label>
            <select
              id="filter-destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-sm text-ink outline-hidden focus:border-pine"
            >
              <option value="all">All Regions</option>
              {destinations.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-duration"
              className="mb-1.5 block text-xs font-medium text-ink-muted"
            >
              Trip Duration
            </label>
            <select
              id="filter-duration"
              value={durationFilter}
              onChange={(e) =>
                setDurationFilter(
                  e.target.value as "all" | "short" | "medium" | "long"
                )
              }
              className="w-full rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-sm text-ink outline-hidden focus:border-pine"
            >
              <option value="all">Any Duration</option>
              <option value="short">3â€“4 Days (Weekend)</option>
              <option value="medium">5â€“6 Days (Classic)</option>
              <option value="long">7+ Days (Expedition)</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-month"
              className="mb-1.5 block text-xs font-medium text-ink-muted"
            >
              Batch Month
            </label>
            <select
              id="filter-month"
              value={monthFilter}
              onChange={(e) => setMonthFilter(e.target.value)}
              className="w-full rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-sm text-ink outline-hidden focus:border-pine"
            >
              <option value="all">All Upcoming Months</option>
              {availableMonths.map((ym) => {
                const label = new Date(`${ym}-01T00:00:00`).toLocaleDateString(
                  "en-IN",
                  { month: "long", year: "numeric" }
                );
                return (
                  <option key={ym} value={ym}>
                    {label}
                  </option>
                );
              })}
            </select>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-ink-muted">
              <label htmlFor="filter-budget">Max Starting Price</label>
              <span className="font-mono text-ink">
                â‚¹{budgetMax.toLocaleString("en-IN")}
              </span>
            </div>
            <input
              id="filter-budget"
              type="range"
              min={9000}
              max={30000}
              step={1000}
              value={budgetMax}
              onChange={(e) => setBudgetMax(Number(e.target.value))}
              className="mt-2.5 w-full accent-pine"
            />
          </div>
        </div>
      </div>

      {filteredTrips.length === 0 ? (
        <div className="rounded-3xl border border-hairline bg-ivory p-10 text-center">
          <p className="font-editorial text-2xl font-medium text-ink">
            No group batches match those exact filters
          </p>
          <p className="mt-2 text-sm text-ink-muted">
            Try clearing a filter or widening your budget range to explore open
            departures.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-full bg-pine px-5 py-2.5 text-xs font-medium text-ivory transition hover:bg-pine-deep"
          >
            Show all group trips
          </button>
        </div>
      ) : (
        <section aria-label="Matching group tour packages">
          <div className="mb-4 flex items-center justify-between gap-3 border-b border-hairline pb-3">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
              <span aria-hidden="true" className="h-px w-4 bg-terracotta/70" />
              Available journeys
            </p>
            <p aria-live="polite" className="font-mono text-xs text-ink-muted">
              {filteredTrips.length} {filteredTrips.length === 1 ? "package" : "packages"}
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTrips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

