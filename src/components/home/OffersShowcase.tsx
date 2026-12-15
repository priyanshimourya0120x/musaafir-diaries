import Link from "next/link";
import { ArrowRight, Gift, TicketPercent, Users } from "lucide-react";

const offers = [
  {
    code: "EARLY1500",
    value: "₹1,500",
    title: "A little reward for planning ahead",
    detail: "On select journeys booked 30 days before departure.",
    icon: TicketPercent,
    tone: "red",
  },
  {
    code: "TRAVELTOGETHER",
    value: "8% off",
    title: "The more, the merrier",
    detail: "An example group offer for 4 or more travellers.",
    icon: Users,
    tone: "blue",
  },
  {
    code: "SLOWROAD",
    value: "A local extra",
    title: "Make a little more of the journey",
    detail: "An example experience add-on on selected longer trips.",
    icon: Gift,
    tone: "yellow",
  },
] as const;

const toneClasses = {
  red: {
    card: "bg-[#cc0000] text-white",
    icon: "bg-white/15 text-white",
    code: "border-white/30 bg-white/10 text-white",
    soft: "text-white/80",
    dot: "bg-[#ffb22e]",
  },
  blue: {
    card: "bg-[#0b6a8f] text-white",
    icon: "bg-white/15 text-white",
    code: "border-white/30 bg-white/10 text-white",
    soft: "text-white/80",
    dot: "bg-[#ffb22e]",
  },
  yellow: {
    card: "bg-[#ffb22e] text-[#202629]",
    icon: "bg-black/10 text-[#202629]",
    code: "border-black/15 bg-white/35 text-[#202629]",
    soft: "text-[#202629]/75",
    dot: "bg-[#cc0000]",
  },
};

export function OffersShowcase() {
  return (
    <section
      aria-labelledby="offers-heading"
      className="overflow-hidden border-y border-[#202629]/10 bg-[#fbf8f1] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#cc0000] sm:text-[11px]">
              Little extras for the road
            </p>
            <h2
              id="offers-heading"
              className="font-editorial mt-2 text-3xl font-medium leading-tight tracking-tight text-[#202629] sm:text-4xl"
            >
              Good journeys. Good offers.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#59646a]">
              A few offer ideas to make getting away feel even better.
            </p>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-[#cc0000]/20 bg-white px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#cc0000] sm:text-[10px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#cc0000]" />
            Offer previews · sample content
          </span>
        </div>

        <div className="mb-3 flex justify-end">
          <span className="text-[10px] font-medium text-[#59646a] sm:text-xs">
            Swipe for more offers →
          </span>
        </div>

        <div
          aria-label="Sample travel offers, swipe horizontally for more"
          className="no-scrollbar -mx-4 overflow-x-auto overscroll-x-contain px-4 pb-4 scroll-smooth snap-x snap-mandatory sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10"
          role="region"
          tabIndex={0}
        >
          <div className="flex gap-4">
            {offers.map((offer) => {
              const Icon = offer.icon;
              const tone = toneClasses[offer.tone];

              return (
                <article
                  key={offer.code}
                  className={[
                    "relative flex min-h-64 w-[84vw] max-w-[25rem] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[1.6rem] p-5 shadow-[0_18px_36px_-24px_rgba(32,38,41,0.45)] sm:w-[48%] sm:p-6 lg:w-[32%]",
                    tone.card,
                  ].join(" ")}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border border-current/15"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-5 -top-9 h-32 w-32 rounded-full border border-current/15"
                  />

                  <div className="relative">
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={[
                          "inline-flex h-11 w-11 items-center justify-center rounded-2xl",
                          tone.icon,
                        ].join(" ")}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <span
                        className={[
                          "rounded-full border px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.15em]",
                          tone.code,
                        ].join(" ")}
                      >
                        Sample
                      </span>
                    </div>

                    <p className="font-editorial mt-5 text-3xl font-semibold leading-none tracking-tight sm:text-4xl">
                      {offer.value}
                    </p>
                    <h3 className="mt-2 max-w-[18rem] text-sm font-semibold leading-snug sm:text-base">
                      {offer.title}
                    </h3>
                    <p
                      className={[
                        "mt-1.5 max-w-[19rem] text-xs leading-relaxed",
                        tone.soft,
                      ].join(" ")}
                    >
                      {offer.detail}
                    </p>
                  </div>

                  <div className="relative mt-5 flex items-center justify-between gap-3 border-t border-current/20 pt-3">
                    <span
                      className={[
                        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] font-semibold tracking-wide",
                        tone.code,
                      ].join(" ")}
                    >
                      <span className={["h-1.5 w-1.5 rounded-full", tone.dot].join(" ")} />
                      {offer.code}
                    </span>
                    <Link
                      href="/trips"
                      className="group inline-flex items-center gap-1.5 text-xs font-semibold"
                    >
                      See journeys
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
