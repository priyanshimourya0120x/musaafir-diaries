import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { getAllDestinations, getAllTrips } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Explore the five Indian regions where Musaafir Diaries leads small-group journeys.",
};

export default function DestinationsPage() {
  const destinations = getAllDestinations();
  const trips = getAllTrips();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            <span aria-hidden="true" className="h-px w-5 bg-terracotta/70" />
            Field guide · India
          </p>
          <h1 className="font-editorial mt-2 text-4xl font-medium text-ink sm:text-5xl">
            The places behind our journeys
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Five regions, each with its own pace, landscape, and ready-made group
            journeys. Choose a place to see the trips planned there.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {destinations.map((dest, index) => {
            const regionTrips = trips.filter(
              (t) => t.destinationSlug === dest.slug
            );
            return (
              <section
                key={dest.slug}
                className="grid overflow-hidden rounded-2xl border border-hairline border-t-2 border-t-terracotta/50 bg-[#fcfaf5] md:grid-cols-12 md:rounded-3xl"
              >
                <div className="relative aspect-[16/10] bg-sand md:col-span-5 md:aspect-auto">
                  <Image
                    src={dest.heroImage}
                    alt={dest.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
                        <span aria-hidden="true" className="h-px w-4 bg-terracotta/70" />
                        Region note {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1 text-xs font-medium text-pine">
                        <Calendar className="h-3.5 w-3.5" />
                        Best: {dest.bestSeason}
                      </span>
                    </div>
                    <h2 className="font-editorial mt-2 text-3xl font-medium text-ink">
                      {dest.name}
                    </h2>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-ink-subtle">
                      {dest.region}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {dest.description}
                    </p>
                    <p className="mt-3 text-xs text-ink-subtle">
                      Ideal for: {dest.idealFor}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
                    <span className="text-xs text-ink-muted">
                      {regionTrips.length}{" "}
                      {regionTrips.length === 1
                        ? "group itinerary"
                        : "group itineraries"}{" "}
                      available
                    </span>
                    <Link
                      href={`/trips?destination=${dest.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-pine px-5 py-2.5 text-xs font-medium text-ivory transition hover:bg-pine-deep"
                    >
                      Explore {dest.name} trips
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
