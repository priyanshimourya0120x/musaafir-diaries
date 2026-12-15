import { Compass, HeartHandshake, Home, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";

const pillars = [
  {
    icon: Compass,
    title: "Small 10–12 person batches",
    description:
      "Large enough for warm group camaraderie, small enough that we fit into family-run mountain cottages and never feel like a tour bus.",
  },
  {
    icon: Home,
    title: "Stays picked for calm, not just location",
    description:
      "Riverside cedar cabins, heritage houseboats, and mud-brick homestays vetted in person for cleanliness, warmth, and quiet views.",
  },
  {
    icon: HeartHandshake,
    title: "Dedicated Trip Captains",
    description:
      "A calm, route-trained captain handles permits, cabs, check-ins, and group introductions so solo travellers feel at home from hour one.",
  },
  {
    icon: Sparkles,
    title: "Pre-planned, never rushed",
    description:
      "Every transfer, meal, and permit is locked ahead of time—yet mornings leave room for slow coffee, journaling, and unhurried viewpoints.",
  },
];

export function WhyGroupTravel() {
  return (
    <section id="our-way" className="bg-sand/55 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Musaafir Way"
          title="Why our pre-planned group trips feel effortless"
          description="We organize every logistical thread in advance so your attention stays on the valley, the trail, and the people beside you."
          align="center"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-3xl border border-hairline bg-ivory p-6 transition hover:border-pine/25"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mist text-pine">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="font-editorial mt-5 text-xl font-medium text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
