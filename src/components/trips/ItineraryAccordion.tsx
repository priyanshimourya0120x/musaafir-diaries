"use client";

import { useState } from "react";
import { ChevronDown, MapPin, Mountain, Utensils } from "lucide-react";
import type { ItineraryDay } from "@/types/cms";

interface ItineraryAccordionProps {
  days: ItineraryDay[];
}

export function ItineraryAccordion({ days }: ItineraryAccordionProps) {
  const [openDays, setOpenDays] = useState<number[]>([1]);

  const toggleDay = (dayNumber: number) => {
    setOpenDays((prev) =>
      prev.includes(dayNumber)
        ? prev.filter((d) => d !== dayNumber)
        : [...prev, dayNumber]
    );
  };

  const allExpanded = openDays.length === days.length;

  const toggleAll = () => {
    setOpenDays(allExpanded ? [] : days.map((d) => d.day));
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-xs text-ink-muted">
          Pre-planned route pacing with buffer for unhurried stops
        </p>
        <button
          type="button"
          onClick={toggleAll}
          className="text-xs font-medium text-pine hover:underline underline-offset-4"
        >
          {allExpanded ? "Collapse all" : "Expand all days"}
        </button>
      </div>

      <div className="space-y-3">
        {days.map((item) => {
          const isOpen = openDays.includes(item.day);
          return (
            <div
              key={item.day}
              className="overflow-hidden rounded-2xl border border-hairline bg-ivory transition"
            >
              <button
                type="button"
                onClick={() => toggleDay(item.day)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-linen/60"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-md border border-terracotta/20 bg-terracotta-soft/70 px-1 font-mono text-[10px] font-semibold uppercase text-terracotta">
                    D{item.day}
                  </span>
                  <span className="font-editorial text-lg font-medium text-ink">
                    {item.title}
                  </span>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-hairline/80 bg-linen/45 px-5 py-4 pl-[4.25rem]">
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {item.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs text-ink-muted">
                    {item.stayLocation && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-3 py-1 border border-hairline">
                        <MapPin className="h-3 w-3 text-pine" />
                        {item.stayLocation}
                      </span>
                    )}
                    {item.mealsIncluded && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-3 py-1 border border-hairline">
                        <Utensils className="h-3 w-3 text-pine" />
                        {item.mealsIncluded}
                      </span>
                    )}
                    {item.altitudeOrDrive && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-3 py-1 border border-hairline">
                        <Mountain className="h-3 w-3 text-pine" />
                        {item.altitudeOrDrive}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
