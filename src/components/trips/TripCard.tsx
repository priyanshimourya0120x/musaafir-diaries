import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Star, Users } from "lucide-react";
import {
  formatDateRange,
  formatINR,
  getBatchStatusMeta,
  getStartingPrice,
} from "@/lib/format";
import { getNextOpenBatch } from "@/lib/queries";
import type { Trip } from "@/types/cms";

interface TripCardProps {
  trip: Trip;
  showRating?: boolean;
}

export function TripCard({ trip, showRating = true }: TripCardProps) {
  const startingTier = getStartingPrice(trip);
  const nextBatch = getNextOpenBatch(trip.slug);
  const isWaitlist = trip.visibilityStatus === "seasonal_waitlist";
  const batchMeta = nextBatch ? getBatchStatusMeta(nextBatch.status) : null;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-hairline border-t-2 border-t-terracotta/50 bg-[#fcfaf5] transition duration-300 hover:-translate-y-0.5 hover:border-pine/30 hover:shadow-[0_18px_40px_-24px_rgba(24,34,30,0.22)] sm:rounded-3xl">
      <Link href={`/trips/${trip.slug}`} className="relative aspect-[16/10] overflow-hidden bg-sand">
        <Image
          src={trip.heroImage}
          alt={trip.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/45 via-transparent to-transparent" />

        <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-2">
          {isWaitlist ? (
            <span className="rounded-full bg-ivory/95 px-3 py-1 text-[11px] font-medium text-ink backdrop-blur-xs">
              Seasonal Waitlist
            </span>
          ) : (
            batchMeta && (
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-medium backdrop-blur-xs ${
                  batchMeta.tone === "terracotta"
                    ? "bg-terracotta text-white"
                    : batchMeta.tone === "pine"
                      ? "bg-ivory/95 text-pine"
                      : "bg-ivory/90 text-ink-muted"
                }`}
              >
                {batchMeta.label}
              </span>
            )
          )}
        </div>

        <span className="absolute bottom-3.5 right-3.5 rounded-full bg-pine-deep/80 px-3 py-1 font-mono text-[11px] font-medium text-ivory backdrop-blur-xs">
          {trip.durationDays}D / {trip.durationNights}N
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
          <span className="font-medium text-pine">{trip.destinationName}</span>
          {showRating && (
            <span className="inline-flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-terracotta text-terracotta" />
              <span className="font-medium text-ink">{trip.rating.toFixed(1)}</span>
              <span className="text-ink-subtle">({trip.reviewCount})</span>
            </span>
          )}
        </div>

        <Link href={`/trips/${trip.slug}`} className="mt-2 block">
          <h3 className="font-editorial text-xl font-medium leading-snug text-ink transition group-hover:text-pine">
            {trip.title}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-muted">
          {trip.subtitle}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-pine-soft" />
            Max {trip.groupSizeMax} travellers
          </span>
          {isWaitlist ? (
            <span className="inline-flex items-center gap-1.5 text-terracotta">
              <Calendar className="h-3.5 w-3.5" />
              {trip.seasonalReopenLabel}
            </span>
          ) : (
            nextBatch && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-pine-soft" />
                Next: {formatDateRange(nextBatch.startDate, nextBatch.endDate)}
              </span>
            )
          )}
        </div>

        <div className="mt-5 flex items-end justify-between border-t border-hairline pt-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-ink-subtle">
              Starting ({startingTier.roomType})
            </p>
            <div className="mt-0.5 flex items-baseline gap-2">
              <span className="font-mono text-lg font-semibold text-ink">
                {formatINR(startingTier.amount)}
              </span>
              {startingTier.originalAmount && (
                <span className="font-mono text-xs text-ink-subtle line-through">
                  {formatINR(startingTier.originalAmount)}
                </span>
              )}
            </div>
          </div>

          <Link
            href={`/trips/${trip.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3.5 py-2 text-xs font-medium text-pine transition hover:bg-pine hover:text-ivory"
          >
            View trip
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
