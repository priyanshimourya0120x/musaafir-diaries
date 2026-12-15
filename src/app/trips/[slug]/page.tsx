import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Compass, Mountain, Star, Users } from "lucide-react";
import { TripDetailClient } from "@/components/trips/TripDetailClient";
import {
  getAllTrips,
  getBatchesForTrip,
  getReviewsForTrip,
  getTripBySlug,
  getTripResolvedDefaults,
} from "@/lib/queries";

export async function generateStaticParams() {
  return getAllTrips().map((trip) => ({ slug: trip.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const trip = getTripBySlug(slug);
  if (!trip) {
    return { title: "Trip not found" };
  }
  return {
    title: trip.title,
    description: trip.subtitle,
  };
}

export default async function TripDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const trip = getTripBySlug(slug);

  if (!trip) {
    notFound();
  }

  const batches = getBatchesForTrip(trip.slug);
  const { inclusions, exclusions, faqs } = getTripResolvedDefaults(trip);
  const reviews = getReviewsForTrip(trip.slug);

  return (
    <div className="pb-24 pt-8 sm:pb-20 sm:pt-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/trips"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition hover:text-pine"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to all group trips
        </Link>

        <p className="mt-5 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta sm:text-xs">
          <span aria-hidden="true" className="h-px w-5 bg-terracotta/70" />
          Trip journal <span className="text-ink-subtle">/</span> {trip.destinationName}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs">
          <span className="rounded-full bg-mist px-3 py-1 font-medium text-pine">
            {trip.destinationName}
          </span>
          <span className="rounded-full border border-hairline bg-ivory px-3 py-1 font-mono text-ink">
            {trip.durationDays} Days / {trip.durationNights} Nights
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-hairline bg-ivory px-3 py-1 text-ink-muted">
            <Users className="h-3.5 w-3.5 text-pine" />
            {trip.groupSizeMin}–{trip.groupSizeMax} Travellers
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-hairline bg-ivory px-3 py-1 text-ink-muted">
            <Mountain className="h-3.5 w-3.5 text-pine" />
            {trip.difficulty}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-hairline bg-ivory px-3 py-1 text-ink-muted">
            <Compass className="h-3.5 w-3.5 text-pine" />
            {trip.paceLabel}
          </span>
          <span className="inline-flex items-center gap-1 text-ink">
            <Star className="h-3.5 w-3.5 fill-terracotta text-terracotta" />
            <strong>{trip.rating.toFixed(1)}</strong>
            <span className="text-ink-subtle">({trip.reviewCount} reviews)</span>
          </span>
        </div>

        <h1 className="font-editorial mt-4 max-w-3xl text-3xl font-medium leading-[1.1] text-ink sm:text-5xl">
          {trip.title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
          {trip.subtitle}
        </p>

        {/* Gallery */}
        <div className="mt-8 grid gap-3 sm:grid-cols-12">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-hairline bg-sand sm:col-span-8">
            <Image
              src={trip.heroImage}
              alt={trip.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover"
            />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:col-span-4 sm:grid-cols-1">
            {trip.gallery.slice(1, 3).map((img, idx) => (
              <div
                key={`${img}-${idx}`}
                className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-hairline bg-sand"
              >
                <Image
                  src={img}
                  alt={`${trip.title} view ${idx + 2}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.14em] text-ink-subtle sm:text-xs">
          <span>Route collection</span>
          <span className="font-mono">{trip.durationDays} days · {trip.durationNights} nights</span>
        </div>

        <Suspense
          fallback={
            <div className="mt-10 rounded-3xl border border-hairline bg-ivory p-8 text-sm text-ink-muted">
              Loading trip itinerary & batches...
            </div>
          }
        >
          <TripDetailClient
            trip={trip}
            batches={batches}
            inclusions={inclusions}
            exclusions={exclusions}
            faqs={faqs}
            reviews={reviews}
          />
        </Suspense>
      </div>
    </div>
  );
}
