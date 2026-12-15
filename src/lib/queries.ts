import { destinations } from "@/data/destinations";
import { diaryPosts } from "@/data/diaries";
import { reviews } from "@/data/reviews";
import { siteSettings } from "@/data/settings";
import { departureBatches, trips } from "@/data/trips";
import type { DepartureBatch, Trip } from "@/types/cms";

/**
 * Data access layer for Musaafir Diaries.
 * In Phase 1 CMS integration, these helpers become Payload Local API / REST queries
 * with Next.js cache tags without modifying page or component contracts.
 */

export function getSiteSettings() {
  return siteSettings;
}

export function getAllDestinations() {
  return destinations;
}

export function getAllTrips(): Trip[] {
  return trips.filter((t) => t.visibilityStatus !== "draft");
}

export function getFeaturedTrips(): Trip[] {
  return getAllTrips().filter((t) => t.featured);
}

export function getTripBySlug(slug: string): Trip | undefined {
  return getAllTrips().find((t) => t.slug === slug);
}

export function getBatchesForTrip(tripSlug: string): DepartureBatch[] {
  return departureBatches
    .filter((b) => b.tripSlug === tripSlug)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
}

export function getNextOpenBatch(tripSlug: string): DepartureBatch | undefined {
  const batches = getBatchesForTrip(tripSlug);
  return (
    batches.find(
      (b) =>
        b.status === "guaranteed" ||
        b.status === "filling_fast" ||
        b.status === "open"
    ) ?? batches[0]
  );
}

export function getUpcomingBatchesCatalog(limit = 6) {
  return departureBatches
    .filter((b) => b.status !== "closed")
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
    .slice(0, limit)
    .map((batch) => ({
      batch,
      trip: getTripBySlug(batch.tripSlug),
    }))
    .filter((item): item is { batch: DepartureBatch; trip: Trip } =>
      Boolean(item.trip)
    );
}

export function getFeaturedReviews() {
  return reviews.filter((r) => r.featured);
}

export function getReviewsForTrip(tripSlug: string) {
  const specific = reviews.filter((r) => r.tripSlug === tripSlug);
  return specific.length > 0 ? specific : reviews.slice(0, 2);
}

export function getAllDiaries() {
  return diaryPosts;
}

export function getTripResolvedDefaults(trip: Trip) {
  return {
    inclusions:
      trip.inclusions.length > 0
        ? trip.inclusions
        : siteSettings.sharedInclusions,
    exclusions:
      trip.exclusions.length > 0
        ? trip.exclusions
        : siteSettings.sharedExclusions,
    faqs: trip.faqs.length > 0 ? trip.faqs : siteSettings.sharedFaqs,
  };
}
