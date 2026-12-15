import { Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getFeaturedReviews } from "@/lib/queries";

export function TestimonialsSection() {
  const reviews = getFeaturedReviews();

  return (
    <section className="border-y border-hairline bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="From Past Batches"
          title="Travellers who joined solo and left with a circle"
          description="Unfiltered notes from people who stepped onto a Musaafir Diaries departure for the first time."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {reviews.map((review) => (
            <blockquote
              key={review.id}
              className="flex flex-col justify-between rounded-3xl border border-hairline bg-linen/75 p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-terracotta">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-pine/25" />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink sm:text-base">
                  “{review.quote}”
                </p>
              </div>

              <footer className="mt-6 flex items-center gap-3.5 border-t border-hairline pt-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mist font-mono text-xs font-semibold text-pine">
                  {review.avatarInitials}
                </span>
                <div>
                  <p className="text-sm font-medium text-ink">
                    {review.travelerName}{" "}
                    <span className="font-normal text-ink-subtle">
                      · {review.originCity}
                    </span>
                  </p>
                  <p className="text-xs text-ink-muted">
                    {review.tripTitle} · {review.batchMonth}
                  </p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
