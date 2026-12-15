"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Compass,
  MapPin,
  MessageCircle,
  MoveHorizontal,
  MoveUpRight,
} from "lucide-react";
import { useWhatsApp } from "@/components/shared/WhatsAppModal";

const sampleJourneys = [
  {
    title: "Tirthan & Jibhi",
    description: "Valley cabins · forest walks",
    href: "/trips/tirthan-jibhi-slow-escape",
  },
  {
    title: "Gokarna & Honnavar",
    description: "Coastal trails · quiet coves",
    href: "/trips/gokarna-honnavar-coastal-walk",
  },
];

export function HeroSection() {
  const { openWhatsAppGate } = useWhatsApp();

  return (
    <section className="relative isolate overflow-hidden bg-[#152328] text-white">
      <Image
        src="/images/hero-himalayas.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(13,29,34,0.88)_0%,rgba(13,29,34,0.76)_38%,rgba(13,29,34,0.38)_72%,rgba(13,29,34,0.2)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(13,29,34,0.82)_0%,rgba(13,29,34,0)_48%)]"
      />

      <div className="relative mx-auto flex min-h-[620px] max-w-7xl flex-col justify-center px-4 pb-10 pt-12 sm:min-h-[680px] sm:px-6 sm:pb-14 sm:pt-16 lg:min-h-[740px] lg:px-10">
        <div className="grid min-w-0 grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="relative z-10 min-w-0 max-w-2xl lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ffcf78] sm:text-xs">
              <span className="h-px w-7 bg-[#ffb22e]" />
              Pre-planned group tour packages · India
            </p>

            <h1 className="font-editorial mt-4 max-w-[15ch] text-[2.85rem] font-medium leading-[1.02] tracking-[-0.045em] text-white sm:mt-5 sm:text-6xl lg:max-w-none lg:text-[5.2rem]">
              Group tours,
              <br />
              <span className="relative inline-block italic text-[#ffcf78]">
                planned before you go.
                <svg
                  aria-hidden="true"
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 14"
                  fill="none"
                >
                  <path
                    d="M3 10C73 3 194 2 296 8"
                    stroke="#ffb22e"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-6 text-white/85 sm:mt-7 sm:text-base sm:leading-8">
              Choose a fixed-date group tour. We plan the itinerary, stays,
              shared transport, and trip leader before you go.
            </p>

            <div className="mt-6 flex flex-col items-start gap-3 sm:mt-8 sm:flex-row sm:items-center">
              <Link
                href="/trips"
                className="group inline-flex min-h-11 w-fit max-w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#ffb22e] px-5 text-xs font-bold text-[#202629] shadow-lg shadow-black/20 transition duration-200 hover:-translate-y-0.5 hover:bg-[#ffc35a] sm:min-h-12 sm:gap-3 sm:px-6 sm:text-sm"
              >
                Browse group tour packages
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <button
                type="button"
                onClick={() => openWhatsAppGate()}
                className="inline-flex min-h-11 w-fit max-w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/45 bg-white/10 px-5 text-xs font-medium text-white backdrop-blur-sm transition hover:border-white/75 hover:bg-white/20 sm:min-h-12 sm:text-sm"
              >
                <MessageCircle className="h-4 w-4 text-[#ffcf78]" />
                Ask about a group tour
              </button>
            </div>

          </div>

          <div className="relative z-10 min-w-0 lg:col-span-5">
            <div className="mb-3 flex items-center justify-between gap-2 text-white">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/90 sm:text-[11px]">
                Sample group packages
              </span>
              <span className="inline-flex items-center gap-1.5 text-[9px] font-medium text-white/80 sm:text-[10px]">
                Swipe to explore <MoveHorizontal className="h-3.5 w-3.5" />
              </span>
            </div>

            <div
              aria-label="Sample group tour packages, swipe horizontally for more"
              className="no-scrollbar -mr-4 overflow-x-auto overscroll-x-contain scroll-smooth pr-4 sm:-mr-6 sm:pr-6 lg:mr-0 lg:overflow-visible lg:pr-0"
              role="region"
              tabIndex={0}
            >
              <div className="flex snap-x snap-mandatory gap-3 pb-2 lg:flex-col lg:gap-4">
                {sampleJourneys.map((journey, index) => (
                  <Link
                    key={journey.title}
                    href={journey.href}
                    className="group flex w-[84%] shrink-0 snap-start items-center justify-between gap-3 rounded-2xl border border-white/40 bg-[#fbf8f1]/95 p-3.5 text-[#202629] shadow-[0_20px_50px_-25px_rgba(0,0,0,0.65)] backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white sm:w-[82%] sm:p-4 lg:w-full"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ffb22e] text-[#202629]">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#cc0000] sm:text-[10px]">
                          Example package {index + 1}
                        </p>
                        <p className="font-editorial mt-0.5 truncate text-base font-medium sm:text-lg">
                          {journey.title}
                        </p>
                        <p className="truncate text-[10px] text-[#59646a] sm:text-xs">
                          {journey.description}
                        </p>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0b6a8f] text-white transition group-hover:bg-[#075773] sm:h-11 sm:w-11"
                    >
                      <MoveUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <a
          href="#journeys"
          className="mt-6 inline-flex w-fit items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/75 transition hover:text-white sm:mt-8 sm:text-[10px]"
        >
          Scroll to discover
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
