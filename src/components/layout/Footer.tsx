"use client";

import Link from "next/link";
import { Compass, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteSettings } from "@/data/settings";
import { useWhatsApp } from "@/components/shared/WhatsAppModal";

export function Footer() {
  const { openWhatsAppGate } = useWhatsApp();

  return (
    <footer className="border-t border-pine/20 bg-pine-deep text-linen">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-linen/20 bg-white/10 text-linen">
                <Compass className="h-4 w-4" />
              </span>
              <span className="font-editorial text-xl font-semibold text-white">
                {siteSettings.brandName}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-linen/75">
              Pre-planned, small-group journeys across India capped at 12
              travellers—designed for unhurried mornings, warm stays, and genuine
              connection.
            </p>
            <button
              type="button"
              onClick={() => openWhatsAppGate()}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-linen/25 bg-white/10 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/20"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Ask about a group tour
            </button>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-linen/60">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-linen/80">
              <li>
                <Link href="/trips" className="transition hover:text-white">
                  All Group Tours
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="transition hover:text-white">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/diaries" className="transition hover:text-white">
                  Travel Diaries
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-white">
                  About Musaafir
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-linen/60">
              Popular Regions
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-linen/80">
              <li>
                <Link
                  href="/trips?destination=himachal"
                  className="transition hover:text-white"
                >
                  Tirthan & Himachal
                </Link>
              </li>
              <li>
                <Link
                  href="/trips?destination=spiti"
                  className="transition hover:text-white"
                >
                  Spiti Valley Circuit
                </Link>
              </li>
              <li>
                <Link
                  href="/trips?destination=kashmir"
                  className="transition hover:text-white"
                >
                  Kashmir Retreats
                </Link>
              </li>
              <li>
                <Link
                  href="/trips?destination=meghalaya"
                  className="transition hover:text-white"
                >
                  Meghalaya Hills
                </Link>
              </li>
              <li>
                <Link
                  href="/trips?destination=gokarna"
                  className="transition hover:text-white"
                >
                  Gokarna Coastline
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-linen/60">
              Reach Us
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-linen/80">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-linen/60" />
                <a href={`tel:${siteSettings.displayPhone.replace(/\s/g, "")}`} className="hover:text-white">{siteSettings.displayPhone}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-linen/60" />
                <a
                  href={`mailto:${siteSettings.email}`}
                  className="hover:text-white"
                >
                  {siteSettings.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-linen/60"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>{siteSettings.instagramHandle}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-linen/60" />
                <span className="text-xs leading-relaxed text-linen/70">
                  {siteSettings.officeAddress}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-linen/60 sm:flex-row sm:items-center">
          <p>
            © 2026–2027 {siteSettings.brandName}. Crafted for calm, pre-planned
            group travel.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link href="/policies#cancellation" className="hover:text-linen">
              Cancellation Policy
            </Link>
            <Link href="/policies#privacy" className="hover:text-linen">
              Privacy & Consent
            </Link>
            <Link href="/policies#terms" className="hover:text-linen">
              Terms of Travel
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
