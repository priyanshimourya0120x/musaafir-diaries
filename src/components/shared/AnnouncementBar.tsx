"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, X } from "lucide-react";
import { siteSettings } from "@/data/settings";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  const coupon = siteSettings.activeCoupon;

  if (dismissed || !coupon.active || !coupon.displayOnSite) {
    return null;
  }

  return (
    <div className="relative bg-pine-deep px-4 py-2 text-center text-xs text-linen/90 sm:text-[13px]">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 pr-6">
        <Sparkles className="hidden h-3.5 w-3.5 shrink-0 text-terracotta sm:inline" />
        <p className="truncate sm:whitespace-normal">
          <span className="mr-1.5 rounded-full bg-[#ffb22e] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#202629]">
            Sample offer
          </span>
          <span className="font-mono font-semibold tracking-wide text-white">
            {coupon.code}
          </span>{" "}
          <span className="text-linen/75">—</span> {coupon.bannerCopy}{" "}
          <Link
            href="/trips"
            className="ml-1 inline-block font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
          >
            See group tours
          </Link>
        </p>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-linen/60 transition hover:bg-white/10 hover:text-white"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
