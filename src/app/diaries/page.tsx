import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { getAllDiaries, getTripBySlug } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Travel Diaries",
  description:
    "Slow travel notes, altitude pacing tips, and field guides from Musaafir Diaries trip captains.",
};

export default function DiariesPage() {
  const posts = getAllDiaries();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            <span aria-hidden="true" className="h-px w-5 bg-terracotta/70" />
            The travel journal
          </p>
          <h1 className="font-editorial mt-2 text-4xl font-medium text-ink sm:text-5xl">
            Field notes from the road
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Practical preparation guides and quiet essays written by the trip
            captains who lead our batches.
          </p>
        </div>

        <div className="mt-12 space-y-12">
          {posts.map((post) => {
            const relatedTrip = post.relatedTripSlug
              ? getTripBySlug(post.relatedTripSlug)
              : undefined;
            return (
              <article
                key={post.slug}
                id={post.slug}
                className="overflow-hidden rounded-2xl border border-hairline border-t-2 border-t-terracotta/50 bg-[#fcfaf5]"
              >
                <div className="relative aspect-[16/8] bg-sand">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 800px"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-9">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-ink-subtle">
                    <span className="font-semibold uppercase tracking-wider text-terracotta">
                      {post.category}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTimeMinutes} min read
                    </span>
                    <span>·</span>
                    <span>
                      {post.authorName} ({post.authorRole})
                    </span>
                    <time dateTime={post.publishedAt} className="font-mono uppercase tracking-wide">
                      {new Date(`${post.publishedAt}T00:00:00Z`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })}
                    </time>
                  </div>

                  <h2 className="font-editorial mt-3 text-2xl font-medium text-ink sm:text-3xl">
                    {post.title}
                  </h2>

                  <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {post.contentParagraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>

                  {relatedTrip && (
                    <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-hairline bg-linen px-5 py-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-ink-subtle">
                          Related Group Trip
                        </p>
                        <p className="font-editorial text-lg font-medium text-ink">
                          {relatedTrip.title}
                        </p>
                      </div>
                      <Link
                        href={`/trips/${relatedTrip.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-pine px-4 py-2 text-xs font-medium text-ivory transition hover:bg-pine-deep"
                      >
                        View itinerary <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
