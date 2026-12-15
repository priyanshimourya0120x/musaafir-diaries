import { CalendarDays, Compass, MapPin } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Choose a tour package",
    description: "Choose a destination and a ready-made itinerary.",
    icon: MapPin,
  },
  {
    number: "02",
    title: "Choose a departure date",
    description: "Pick a scheduled date and join a small group.",
    icon: CalendarDays,
  },
  {
    number: "03",
    title: "We arrange the trip",
    description: "Stays, shared transport, route, and trip leader are arranged ahead.",
    icon: Compass,
  },
];

export function HowGroupToursWork() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="border-b border-[#202629]/10 bg-[#f2ede2] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#cc0000] sm:text-[11px]">
              How Musaafir Diaries works
            </p>
            <h2
              id="how-it-works-title"
              className="font-editorial mt-2 text-3xl font-medium leading-tight tracking-tight text-[#202629] sm:text-4xl"
            >
              Pick a package. Join a date. We handle the plan.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#59646a]">
            The itinerary and group departure are set before you book.
          </p>
        </div>

        <ol className="mt-8 grid gap-3 sm:mt-10 md:grid-cols-3 md:gap-4">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <li
                key={step.number}
                className="flex gap-4 rounded-2xl border border-[#202629]/10 bg-[#fbf8f1] p-4 sm:p-6"
              >
                <div className="flex shrink-0 flex-col items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ffb22e]/35 text-[#0b6a8f]">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <span className="font-mono text-[10px] font-semibold tracking-wider text-[#cc0000]">
                    {step.number}
                  </span>
                </div>
                <div>
                  <h3 className="font-editorial text-xl font-medium text-[#202629]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#59646a]">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-relaxed text-[#59646a]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#cc0000]" />
          Pre-planned group tours only. No private or custom itineraries.
        </p>
      </div>
    </section>
  );
}
