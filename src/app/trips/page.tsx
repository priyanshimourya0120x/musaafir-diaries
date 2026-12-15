import { Suspense } from "react";
import type { Metadata } from "next";
import { TripsExplorer } from "@/components/trips/TripsExplorer";
import { departureBatches } from "@/data/trips";
import { getAllDestinations, getAllTrips } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Upcoming Group Trips",
  description:
    "Browse pre-planned small-group departures across Himachal, Spiti, Kashmir, Meghalaya, and Gokarna.",
};

export default function TripsPage() {
  const trips = getAllTrips();
  const destinations = getAllDestinations();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            <span aria-hidden="true" className="h-px w-5 bg-terracotta/70" />
            The trip index Â· sample departures
          </p>
          <h1 className="font-editorial mt-2 text-4xl font-medium text-ink sm:text-5xl">
            Find your next group journey
          </h1>
                    <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Choose a ready-made itinerary and fixed departure. We plan the stays,
            shared transport, and Trip Captain for your group.
          </p>
        </div>

        <div className="mt-10">
          <Suspense
            fallback={
              <div className="rounded-3xl border border-hairline bg-ivory p-8 text-sm text-ink-muted">
                Loading upcoming batches...
              </div>
            }
          >
            <TripsExplorer
              trips={trips}
              destinations={destinations}
              batches={departureBatches}
            />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

