import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Compass, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About Musaafir Diaries",
  description:
    "Learn how Musaafir Diaries plans fixed-date, small-group tour packages across India.",
};

const principles = [
  {
    icon: CalendarDays,
    title: "The plan is set before you go",
    description:
      "Each package has a published itinerary and scheduled departure date, so you know what you are joining.",
  },
  {
    icon: Users,
    title: "You travel as a group",
    description:
      "Join other travellers on shared transport and a trip led by a Musaafir trip captain.",
  },
  {
    icon: Compass,
    title: "The logistics are thought through",
    description:
      "Stays, route details, and the key arrangements are planned ahead, leaving you free to enjoy the trip.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-hairline bg-sand/55 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta sm:text-[11px]">
              <span aria-hidden="true" className="h-px w-5 bg-terracotta/70" />
              About Musaafir Diaries
            </p>
            <h1 className="font-editorial mt-3 max-w-[14ch] text-4xl font-medium leading-[1.05] tracking-tight text-[#202629] sm:text-5xl lg:text-6xl">
              Good group trips start with a good plan.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#59646a] sm:text-base sm:leading-8">
              Musaafir Diaries offers pre-planned group tour packages across
              India. Choose a published itinerary and fixed departure date; we
              organize the route, stays, shared transport, and trip leader
              before the group sets off.
            </p>
            <p className="mt-4 max-w-xl text-sm font-medium leading-7 text-[#202629]">
              We focus on group departures—not private trips or made-to-order
              itineraries.
            </p>
            <Link
              href="/trips"
              className="group mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-pine px-6 text-sm font-semibold text-ivory transition hover:bg-pine-deep"
            >
              Browse group tour packages
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="relative min-h-[300px] overflow-hidden rounded-[1.8rem] border border-hairline bg-sand shadow-[0_24px_55px_-30px_rgba(32,38,41,0.25)] sm:min-h-[400px] lg:col-span-6">
            <Image
              src="/images/tirthan-cabin.jpg"
              alt="A quiet mountain stay surrounded by Himalayan trees"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#152328]/75 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 right-5 font-editorial text-2xl text-white sm:bottom-7 sm:left-7 sm:text-3xl">
              A set plan. A shared journey. Room to take it all in.
            </p>
            <p className="absolute bottom-3 left-5 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/75 sm:bottom-5 sm:left-7">
              Route note · Tirthan Valley
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta sm:text-[11px]">
              <span aria-hidden="true" className="h-px w-5 bg-terracotta/70" />
              What to expect
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-medium tracking-tight text-[#202629] sm:text-4xl">
              Planned together, before departure
            </h2>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {principles.map((principle) => {
              const Icon = principle.icon;
              return (
                <article
                  key={principle.title}
                  className="rounded-2xl border border-hairline border-t-2 border-t-terracotta/50 bg-[#fcfaf5] p-5 sm:p-6"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ffb22e]/35 text-[#0b6a8f]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-editorial mt-5 text-xl font-medium text-[#202629]">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#59646a]">
                    {principle.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-pine-deep py-12 text-white sm:py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-10">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">
              Ready to travel together?
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-medium">
              Find a group tour that fits.
            </h2>
          </div>
          <Link
            href="/trips"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#ffb22e] px-6 text-sm font-bold text-[#202629] transition hover:bg-[#ffc35a]"
          >
            See fixed departures <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
