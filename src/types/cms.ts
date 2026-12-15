export type BatchStatus =
  | "open"
  | "filling_fast"
  | "sold_out"
  | "closed"
  | "guaranteed";

export type TripVisibilityStatus =
  | "published"
  | "seasonal_waitlist"
  | "draft";

export type TripCategory =
  | "group_batch"
  | "backpacking"
  | "weekend_escape"
  | "slow_travel";

export type DifficultyLevel = "Easy" | "Easy–Moderate" | "Moderate";

export interface PricingTier {
  id: string;
  label: string;
  roomType: "Quad Sharing" | "Triple Sharing" | "Double Sharing" | "Twin Cottage";
  pickupCity: string;
  amount: number;
  originalAmount?: number;
  isEarlyBird?: boolean;
  earlyBirdNote?: string;
  isStartingPrice?: boolean;
}

export interface DepartureBatch {
  id: string;
  tripSlug: string;
  startDate: string; // ISO YYYY-MM-DD
  endDate: string; // ISO YYYY-MM-DD
  status: BatchStatus;
  totalSeats: number;
  captainName?: string;
  notes?: string;
  tierPriceOverrides?: Record<string, number>;
}

export interface ItineraryDay {
  day: number;
  title: string;
  summary: string;
  stayLocation?: string;
  mealsIncluded?: string;
  altitudeOrDrive?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface PickupPoint {
  city: string;
  location: string;
  time: string;
  note?: string;
}

export interface Trip {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  destinationSlug: string;
  destinationName: string;
  durationDays: number;
  durationNights: number;
  category: TripCategory;
  visibilityStatus: TripVisibilityStatus;
  seasonalReopenLabel?: string;
  difficulty: DifficultyLevel;
  groupSizeMin: number;
  groupSizeMax: number;
  ageRange: string;
  paceLabel: string;
  heroImage: string;
  gallery: string[];
  overview: string;
  highlights: string[];
  pricingTiers: PricingTier[];
  itinerary: ItineraryDay[];
  pickupPoints: PickupPoint[];
  inclusions: string[];
  exclusions: string[];
  faqs: FAQItem[];
  useSharedDefaults: boolean;
  featured: boolean;
  rating: number;
  reviewCount: number;
}

export interface Destination {
  slug: string;
  name: string;
  region: string;
  tagline: string;
  description: string;
  bestSeason: string;
  heroImage: string;
  idealFor: string;
}

export interface Coupon {
  code: string;
  title: string;
  bannerCopy: string;
  discountType: "flat" | "percent";
  value: number;
  validUntil: string;
  applicableTripSlugs: string[] | "all";
  displayTerms: string;
  displayOnSite: boolean;
  active: boolean;
}

export interface Review {
  id: string;
  travelerName: string;
  originCity: string;
  tripTitle: string;
  tripSlug: string;
  batchMonth: string;
  rating: number;
  quote: string;
  avatarInitials: string;
  featured: boolean;
}

export interface DiaryPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTimeMinutes: number;
  publishedAt: string;
  authorName: string;
  authorRole: string;
  coverImage: string;
  contentParagraphs: string[];
  relatedTripSlug?: string;
}

export interface LeadEnquiry {
  id?: string;
  refCode: string;
  name: string;
  phone: string;
  email?: string;
  tripSlug?: string;
  tripTitle?: string;
  batchLabel?: string;
  tierLabel?: string;
  groupSize?: number;
  message?: string;
  source: "trip_form" | "whatsapp_gate" | "contact_form" | "waitlist";
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  gclid?: string;
  fbclid?: string;
  consentTimestamp: string;
  privacyPolicyVersion: string;
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  whatsappNumber: string; // digits with country code, e.g., 919876543210
  displayPhone: string;
  email: string;
  instagramHandle: string;
  officeAddress: string;
  privacyPolicyVersion: string;
  activeCoupon: Coupon;
  sharedInclusions: string[];
  sharedExclusions: string[];
  sharedFaqs: FAQItem[];
}
