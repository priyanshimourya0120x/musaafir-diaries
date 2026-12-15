import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getAllDestinations } from "@/lib/queries";

export function DestinationsGrid() {
  const destinations = getAllDestinations();

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Where We Travel"
          title="Five regions we know intimately"
          description="Instead of spreading across fifty generic packages, we run repeated small-group batches across landscapes where we know the hosts by name."
          actionHref="/destinations"
          actionLabel="All destinations"
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest, idx) => (
            <Link
              key={dest.slug}
              href={`/trips?destination=${dest.slug}`}
              className={`group relative overflow-hidden rounded-3xl border border-hairline bg-sand ${
                idx === 0 ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div
                className={`relative w-full overflow-hidden ${
                  idx === 0 ? "aspect-[16/10] sm:aspect-[16/8]" : "aspect-[16/10]"
                }`}
              >
                <Image
                  src={dest.heroImage}
                  alt={dest.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/85 via-pine-deep/25 to-transparent" />

                <div className="absolute left-5 top-5">
                  <span className="rounded-full bg-ivory/90 px-3 py-1 text-[11px] font-medium text-ink backdrop-blur-xs">
                    Best: {dest.bestSeason}
                  </span>
                </div>

                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-linen/75">
                      {dest.region}
                    </p>
                    <h3 className="font-editorial mt-1 text-2xl font-medium text-white">
                      {dest.name}
                    </h3>
                    <p className="mt-1 max-w-md text-xs leading-relaxed text-linen/85 sm:text-sm">
                      {dest.tagline}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-xs transition group-hover:bg-white group-hover:text-pine">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
