import type { Metadata } from "next";
import { MoveHorizontal } from "lucide-react";
import { DestinationsGrid } from "@/components/home/DestinationsGrid";
import { DiariesPreview } from "@/components/home/DiariesPreview";
import { HowGroupToursWork } from "@/components/home/HowGroupToursWork";
import { HeroSection } from "@/components/home/HeroSection";
import { OffersShowcase } from "@/components/home/OffersShowcase";
import { UpcomingBatchesStrip } from "@/components/home/UpcomingBatchesStrip";
import { WhyGroupTravel } from "@/components/home/WhyGroupTravel";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TripCard } from "@/components/trips/TripCard";
import { getFeaturedTrips } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Pre-Planned Group Tour Packages Across India",
  description:
    "Join a pre-planned group tour package across India on a fixed departure date. Choose your trip; we arrange the itinerary, stays, transport, and trip leader.",
};

export default function HomePage() {
  const featuredTrips = getFeaturedTrips();

  return (
    <>
      <HeroSection />
      <HowGroupToursWork />
      <OffersShowcase />
      <UpcomingBatchesStrip />

      <section id="featured-trips" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Example group tour packages"
            title="Choose a trip. Join the group."
            description="Browse set itineraries and scheduled departures. The sample dates and prices below are placeholders while we design the site."
            actionHref="/trips"
            actionLabel="Explore all group tours"
          />

          <div className="mt-10 mb-3 flex justify-end">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-ink-subtle sm:text-xs">
              Swipe to explore <MoveHorizontal className="h-3.5 w-3.5" />
            </span>
          </div>
          <div
            aria-label="Example group tour packages, swipe horizontally for more"
            className="no-scrollbar -mx-4 overflow-x-auto overscroll-x-contain px-4 pb-5 scroll-smooth snap-x snap-mandatory sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
            role="region"
            tabIndex={0}
          >
            <div className="flex gap-5">
            {featuredTrips.map((trip) => (
              <div
                key={trip.id}
                className="w-[84vw] max-w-[24rem] shrink-0 snap-start sm:w-[48%] lg:w-[32%]"
              >
                <TripCard trip={trip} showRating={false} />
              </div>
            ))}
            </div>
          </div>
        </div>
      </section>

      <WhyGroupTravel />
      <DestinationsGrid />
      <DiariesPreview />
    </>
  );
}
