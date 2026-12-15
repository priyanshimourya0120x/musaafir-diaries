"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Tag,
} from "lucide-react";
import { useWhatsApp } from "@/components/shared/WhatsAppModal";
import { ItineraryAccordion } from "@/components/trips/ItineraryAccordion";
import { siteSettings } from "@/data/settings";
import {
  formatDateRange,
  formatINR,
  generateLeadRefCode,
  getBatchStatusMeta,
  getStartingPrice,
} from "@/lib/format";
import type { DepartureBatch, FAQItem, Review, Trip } from "@/types/cms";

interface TripDetailClientProps {
  trip: Trip;
  batches: DepartureBatch[];
  inclusions: string[];
  exclusions: string[];
  faqs: FAQItem[];
  reviews: Review[];
}

export function TripDetailClient({
  trip,
  batches,
  inclusions,
  exclusions,
  faqs,
  reviews,
}: TripDetailClientProps) {
  const searchParams = useSearchParams();
  const initialBatchId = searchParams.get("batch") ?? undefined;
  const { openWhatsAppGate } = useWhatsApp();
  const isWaitlist = trip.visibilityStatus === "seasonal_waitlist";

  const selectableBatches = batches.filter(
    (b) => b.status !== "sold_out" && b.status !== "closed"
  );
  const defaultBatch =
    selectableBatches.find((b) => b.id === initialBatchId) ??
    selectableBatches[0] ??
    batches[0];

  const [selectedBatchId, setSelectedBatchId] = useState<string>(
    defaultBatch?.id ?? ""
  );
  const [selectedTierId, setSelectedTierId] = useState<string>(
    getStartingPrice(trip).id
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  // Enquiry form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [groupSize, setGroupSize] = useState("1");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(true);
  const [formError, setFormError] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const selectedBatch = batches.find((b) => b.id === selectedBatchId);
  const selectedTier =
    trip.pricingTiers.find((t) => t.id === selectedTierId) ??
    trip.pricingTiers[0];

  const activeTierAmount =
    selectedBatch?.tierPriceOverrides?.[selectedTier.id] ?? selectedTier.amount;

  const selectedBatchLabel = selectedBatch
    ? formatDateRange(selectedBatch.startDate, selectedBatch.endDate)
    : isWaitlist
      ? trip.seasonalReopenLabel ?? "Next Seasonal Batch"
      : undefined;

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (name.trim().length < 2) {
      setFormError("Please enter your full name.");
      return;
    }
    if (digits.length < 10) {
      setFormError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!consent) {
      setFormError("Please confirm consent so our trip advisor can reach you.");
      return;
    }
    setFormError("");
    setSubmittedRef(generateLeadRefCode());
  };

  const scrollToEnquiry = () => {
    setEnquiryOpen(true);
    document
      .getElementById("trip-enquiry-box")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <>
      <div className="mt-6 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* Right column: Sticky Enquiry + WhatsApp card */}
        <aside
          id="trip-enquiry-box"
          className="order-1 lg:order-last lg:sticky lg:top-24 lg:col-span-4"
        >
          <div className="rounded-2xl border border-hairline border-t-2 border-t-terracotta/50 bg-[#fcfaf5] p-5 shadow-[0_24px_48px_-28px_rgba(24,34,30,0.2)] sm:rounded-3xl sm:p-6">
            <div className="flex items-start justify-between gap-3 border-b border-hairline pb-4">
              <div>
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-terracotta">Your trip, reserved</p>
                <p className="text-[11px] uppercase tracking-wider text-ink-subtle">
                  {selectedTier.label}
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-semibold text-ink">
                    {formatINR(activeTierAmount)}
                  </span>
                  <span className="text-xs text-ink-muted">/ person</span>
                </div>
              </div>
              {siteSettings.activeCoupon.active && (
                <span className="inline-flex items-center gap-1 rounded-full bg-terracotta-soft px-2.5 py-1 font-mono text-[11px] font-medium text-terracotta">
                  <Tag className="h-3 w-3" />
                  {siteSettings.activeCoupon.code}
                </span>
              )}
            </div>

            {siteSettings.activeCoupon.active && (
              <div className="mt-3.5 flex items-start gap-2 rounded-2xl bg-mist/70 px-3.5 py-2.5 text-xs text-pine">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{siteSettings.activeCoupon.displayTerms}</span>
              </div>
            )}

            <div className="mt-4 rounded-xl border border-hairline bg-linen px-3.5 py-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">Selected departure</p>
              <p className="mt-0.5 text-sm font-medium text-ink">{selectedBatchLabel ?? "Ask for the next batch"}</p>
            </div>

            <button
              type="button"
              onClick={() =>
                openWhatsAppGate({
                  tripTitle: trip.title,
                  tripSlug: trip.slug,
                  batchLabel: selectedBatchLabel,
                  tierLabel: selectedTier.label,
                })
              }
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-pine/25 bg-mist px-5 py-3 text-sm font-medium text-pine transition hover:bg-pine hover:text-ivory"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </button>

            <button
              type="button"
              aria-expanded={enquiryOpen}
              onClick={() => setEnquiryOpen((open) => !open)}
              className="mt-3 w-full rounded-full bg-pine px-5 py-3 text-sm font-medium text-ivory transition hover:bg-pine-deep"
            >
              {enquiryOpen ? "Close enquiry form" : "Enquire about this trip"}
            </button>

            {enquiryOpen && <>
            <div className="my-4 flex items-center gap-3 text-[11px] uppercase tracking-wider text-ink-subtle">
              <span className="h-px flex-1 bg-hairline" />
              send an enquiry
              <span className="h-px flex-1 bg-hairline" />
            </div>
            {submittedRef ? (
              <div className="rounded-2xl border border-pine/20 bg-mist/60 p-4 text-sm">
                <p className="font-medium text-ink">
                  Enquiry received Â· Ref #{submittedRef}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  Our trip advisor has received your interest for{" "}
                  <strong className="text-ink">{trip.title}</strong> (
                  {selectedBatchLabel}) and will reach out shortly with live
                  seat availability and the detailed PDF itinerary.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="mt-3 text-xs font-medium text-pine underline underline-offset-4"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-ink-muted">
                    Selected Batch
                  </label>
                  <div className="rounded-xl border border-hairline bg-linen px-3.5 py-2 text-xs font-medium text-ink">
                    {selectedBatchLabel}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enq-name"
                    className="mb-1 block text-xs font-medium text-ink-muted"
                  >
                    Full Name
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-sm text-ink outline-hidden focus:border-pine"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label
                      htmlFor="enq-phone"
                      className="mb-1 block text-xs font-medium text-ink-muted"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98..."
                      className="w-full rounded-xl border border-hairline bg-white px-3 py-2.5 text-sm text-ink outline-hidden focus:border-pine"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-size"
                      className="mb-1 block text-xs font-medium text-ink-muted"
                    >
                      Travellers
                    </label>
                    <select
                      id="enq-size"
                      value={groupSize}
                      onChange={(e) => setGroupSize(e.target.value)}
                      className="w-full rounded-xl border border-hairline bg-white px-3 py-2.5 text-sm text-ink outline-hidden focus:border-pine"
                    >
                      <option value="1">1 (Solo)</option>
                      <option value="2">2 Travellers</option>
                      <option value="3">3 Travellers</option>
                      <option value="4+">4+ Friends</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enq-email"
                    className="mb-1 block text-xs font-medium text-ink-muted"
                  >
                    Email (for PDF itinerary)
                  </label>
                  <input
                    id="enq-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-sm text-ink outline-hidden focus:border-pine"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enq-msg"
                    className="mb-1 block text-xs font-medium text-ink-muted"
                  >
                    Questions or notes (optional)
                  </label>
                  <textarea
                    id="enq-msg"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Any dietary or pickup questions..."
                    className="w-full rounded-xl border border-hairline bg-white px-3.5 py-2 text-sm text-ink outline-hidden focus:border-pine"
                  />
                </div>

                <label className="flex items-start gap-2 text-[11px] leading-relaxed text-ink-muted">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-3.5 w-3.5 rounded accent-pine"
                  />
                  <span>
                    I consent to Musaafir Diaries storing these details to contact
                    me on WhatsApp, call, or email regarding this trip.
                  </span>
                </label>

                {formError && (
                  <p className="text-xs font-medium text-terracotta">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-full bg-pine px-5 py-3 text-sm font-medium text-ivory transition hover:bg-pine-deep"
                >
                  {isWaitlist ? "Join Priority Waitlist" : "Request Seat & PDF"}
                </button>

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-ink-subtle">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Zero payment needed now to enquire
                </p>
              </form>
            )}
            </>}
          </div>
        </aside>
        {/* Left column: main trip narrative & logistics */}
        <div className="order-2 space-y-10 lg:order-first lg:col-span-8 lg:space-y-12">
          {/* Overview + Highlights */}
          <section>
            <h2 className="font-editorial text-2xl font-medium text-ink sm:text-3xl">
              The route, at a glance
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {trip.overview}
            </p>

            <div className="mt-6 rounded-3xl border border-hairline bg-ivory p-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                Trip Highlights
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {trip.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Upcoming Departure Batches */}
          <section>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-editorial text-2xl font-medium text-ink sm:text-3xl">
                  Upcoming fixed batches
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Choose a batch date below to pre-fill your enquiry or WhatsApp
                  chat.
                </p>
              </div>
            </div>

            {isWaitlist ? (
              <div className="mt-5 rounded-3xl border border-terracotta/30 bg-terracotta-soft/50 p-6">
                <p className="font-editorial text-xl font-medium text-ink">
                  {trip.seasonalReopenLabel}
                </p>
                <p className="mt-1.5 text-sm text-ink-muted">
                  This alpine route opens seasonally once snow clears. Join the
                  priority waitlist to receive confirmed batch dates first.
                </p>
              </div>
            ) : (
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {batches.map((batch) => {
                  const meta = getBatchStatusMeta(batch.status);
                  const disabled =
                    batch.status === "sold_out" || batch.status === "closed";
                  const active = batch.id === selectedBatchId;

                  return (
                    <button
                      key={batch.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => setSelectedBatchId(batch.id)}
                      className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                        disabled
                          ? "cursor-not-allowed border-hairline bg-sand/60 opacity-60"
                          : active
                            ? "border-pine bg-mist/60 ring-1 ring-pine"
                            : "border-hairline bg-ivory hover:border-pine/40"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-ink">
                          <Calendar className="h-4 w-4 text-pine" />
                          {formatDateRange(batch.startDate, batch.endDate)}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                            meta.tone === "terracotta"
                              ? "bg-terracotta text-white"
                              : meta.tone === "pine"
                                ? "bg-pine/10 text-pine"
                                : "bg-sand text-ink-muted"
                          }`}
                        >
                          {meta.label}
                        </span>
                      </div>
                      <div className="mt-2.5 flex items-center justify-between text-xs text-ink-muted">
                        <span>
                          {batch.notes ?? `Max ${batch.totalSeats} seats`}
                        </span>
                        {batch.captainName && (
                          <span>Captain: {batch.captainName}</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Pricing Tiers (Room sharing + pickup city) */}
          <section>
            <h2 className="font-editorial text-2xl font-medium text-ink sm:text-3xl">
              Sharing & pickup options
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Transparent per-person rates by room sharing and boarding point.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {trip.pricingTiers.map((tier) => {
                const active = tier.id === selectedTier.id;
                const price =
                  selectedBatch?.tierPriceOverrides?.[tier.id] ?? tier.amount;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTierId(tier.id)}
                    className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                      active
                        ? "border-pine bg-mist/60 ring-1 ring-pine"
                        : "border-hairline bg-ivory hover:border-pine/40"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-pine">
                          {tier.roomType}
                        </span>
                        {tier.isEarlyBird && (
                          <span className="rounded-full bg-terracotta-soft px-2 py-0.5 text-[10px] font-medium text-terracotta">
                            Early Bird
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-ink-muted">
                        Pickup: {tier.pickupCity}
                      </p>
                    </div>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="font-mono text-lg font-semibold text-ink">
                        {formatINR(price)}
                      </span>
                      {tier.originalAmount && (
                        <span className="font-mono text-xs text-ink-subtle line-through">
                          {formatINR(tier.originalAmount)}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Day-by-day Itinerary */}
          <section>
            <h2 className="font-editorial mb-4 text-2xl font-medium text-ink sm:text-3xl">
              The journey, day by day
            </h2>
            <ItineraryAccordion days={trip.itinerary} />
          </section>

          {/* Pickup Points */}
          <section>
            <h2 className="font-editorial text-2xl font-medium text-ink sm:text-3xl">
              Reporting & pickup points
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {trip.pickupPoints.map((p) => (
                <div
                  key={`${p.city}-${p.time}`}
                  className="rounded-2xl border border-hairline bg-ivory p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                      <MapPin className="h-4 w-4 text-pine" />
                      {p.city}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-terracotta">
                      <Clock className="h-3.5 w-3.5" />
                      {p.time}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-ink-muted">{p.location}</p>
                  {p.note && (
                    <p className="mt-1 text-xs text-ink-subtle">{p.note}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Inclusions & Exclusions */}
          <section className="grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-hairline bg-ivory p-6">
              <h3 className="font-editorial text-xl font-medium text-ink">
                Whatâ€™s included
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                {inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-hairline bg-linen p-6">
              <h3 className="font-editorial text-xl font-medium text-ink">
                Not included
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                {exclusions.map((exc) => (
                  <li key={exc} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta/70" />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Traveler Reviews */}
          <section>
            <h2 className="font-editorial text-2xl font-medium text-ink sm:text-3xl">
              Notes from past travellers
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-hairline bg-ivory p-5"
                >
                  <p className="text-sm leading-relaxed text-ink">
                    â€œ{rev.quote}â€
                  </p>
                  <p className="mt-4 text-xs font-medium text-ink-muted">
                    {rev.travelerName} Â· {rev.originCity} ({rev.batchMonth})
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* FAQs */}
          <section>
            <h2 className="font-editorial text-2xl font-medium text-ink sm:text-3xl">
              Common questions
            </h2>
            <div className="mt-4 space-y-2.5">
              {faqs.map((faq, idx) => {
                const open = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className="overflow-hidden rounded-2xl border border-hairline bg-ivory"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(open ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-ink"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-ink-muted transition-transform ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="border-t border-hairline/70 px-5 py-3.5 text-sm leading-relaxed text-ink-muted">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

      </div>

      {/* Mobile sticky bottom CTA bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-ivory/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-ink-subtle">
              {selectedTier.roomType}
            </p>
            <p className="font-mono text-base font-semibold text-ink">
              {formatINR(activeTierAmount)}
              <span className="font-sans text-xs font-normal text-ink-muted">
                {" "}
                / person
              </span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                openWhatsAppGate({
                  tripTitle: trip.title,
                  tripSlug: trip.slug,
                  batchLabel: selectedBatchLabel,
                  tierLabel: selectedTier.label,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-pine/30 bg-mist px-3.5 py-2 text-xs font-medium text-pine"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </button>
            <button
              type="button"
              onClick={scrollToEnquiry}
              className="rounded-full bg-pine px-4 py-2 text-xs font-medium text-ivory"
            >
              {isWaitlist ? "Join Waitlist" : "Enquire"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

