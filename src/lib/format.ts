import type { BatchStatus, PricingTier, Trip } from "@/types/cms";

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateRange(startIso: string, endIso: string): string {
  const start = new Date(`${startIso}T00:00:00`);
  const end = new Date(`${endIso}T00:00:00`);

  const sameMonth =
    start.getMonth() === end.getMonth() &&
    start.getFullYear() === end.getFullYear();

  const startDay = start.getDate();
  const endDay = end.getDate();
  const startMonth = start.toLocaleDateString("en-IN", { month: "short" });
  const endMonth = end.toLocaleDateString("en-IN", { month: "short" });

  if (sameMonth) {
    return `${startDay}–${endDay} ${startMonth}`;
  }
  return `${startDay} ${startMonth} – ${endDay} ${endMonth}`;
}

export function formatMonthYear(isoDate: string): string {
  const d = new Date(`${isoDate}T00:00:00`);
  return d.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
}

export function getStartingPrice(trip: Trip): PricingTier {
  const flagged = trip.pricingTiers.find((t) => t.isStartingPrice);
  if (flagged) return flagged;
  return [...trip.pricingTiers].sort((a, b) => a.amount - b.amount)[0];
}

export function getBatchStatusMeta(status: BatchStatus): {
  label: string;
  tone: "pine" | "terracotta" | "muted";
} {
  switch (status) {
    case "guaranteed":
      return { label: "Guaranteed Departure", tone: "pine" };
    case "filling_fast":
      return { label: "Filling Fast", tone: "terracotta" };
    case "open":
      return { label: "Open for Enquiries", tone: "pine" };
    case "sold_out":
      return { label: "Batch Full", tone: "muted" };
    case "closed":
      return { label: "Closed", tone: "muted" };
  }
}

export function generateLeadRefCode(prefix = "MD"): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${rand}`;
}

export function buildWhatsAppUrl(params: {
  whatsappNumber: string;
  refCode: string;
  name?: string;
  tripTitle?: string;
  batchLabel?: string;
  tierLabel?: string;
}): string {
  const lines = [
    `Hi Musaafir Diaries team!`,
    params.tripTitle
      ? `I'm interested in the *${params.tripTitle}* group trip.`
      : `I'd love help planning a group trip with you.`,
    params.batchLabel ? `Preferred batch: ${params.batchLabel}` : null,
    params.tierLabel ? `Sharing preference: ${params.tierLabel}` : null,
    params.name ? `Name: ${params.name}` : null,
    `Ref: #${params.refCode}`,
  ].filter(Boolean);

  const encoded = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${params.whatsappNumber}?text=${encoded}`;
}
