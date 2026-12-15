import Link from "next/link";
import { ArrowRight, Calendar, MoveHorizontal } from "lucide-react";
import { formatDateRange, formatINR, getBatchStatusMeta, getStartingPrice } from "@/lib/format";
import { getUpcomingBatchesCatalog } from "@/lib/queries";

export function UpcomingBatchesStrip() {
  const items = getUpcomingBatchesCatalog(4);

  return (
    <section id="journeys" className="border-y border-[#0b6a8f]/10 bg-[#f2ede2] py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-pine" />
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
              Example fixed departures
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-1.5 text-[10px] font-medium text-ink-subtle sm:inline-flex">
              Swipe to see more <MoveHorizontal className="h-3.5 w-3.5" />
            </span>
            <Link
              href="/trips"
              className="inline-flex items-center gap-1 text-xs font-medium text-pine hover:underline underline-offset-4"
            >
              All group tours <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div
          aria-label="Example departures, swipe horizontally for more"
          className="no-scrollbar -mx-4 overflow-x-auto overscroll-x-contain px-4 pb-3 scroll-smooth sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
          role="region"
          tabIndex={0}
        >
          <div className="flex snap-x snap-mandatory gap-3.5">
          {items.map(({ batch, trip }) => {
            const status = getBatchStatusMeta(batch.status);
            const starting = getStartingPrice(trip);
            return (
              <Link
                key={batch.id}
                href={`/trips/${trip.slug}?batch=${batch.id}`}
                className="group flex w-[82vw] max-w-[26rem] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#202629]/10 bg-[#fbf8f1] p-4 transition hover:-translate-y-0.5 hover:border-[#0b6a8f]/40 hover:bg-white hover:shadow-lg sm:w-[48%] lg:w-[42%]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-ink">
                      {formatDateRange(batch.startDate, batch.endDate)}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                        status.tone === "terracotta"
                          ? "bg-terracotta-soft text-terracotta"
                          : status.tone === "pine"
                            ? "bg-mist text-pine"
                            : "bg-sand text-ink-muted"
                      }`}
                    >
                      {status.label}
                    </span>
                  </div>
                  <p className="font-editorial mt-2.5 text-base font-medium text-ink transition group-hover:text-pine">
                    {trip.title}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-hairline/80 pt-3 text-xs text-ink-muted">
                  <span>
                    {trip.durationDays}D/{trip.durationNights}N ·{" "}
                    {formatINR(starting.amount)}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-pine transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
