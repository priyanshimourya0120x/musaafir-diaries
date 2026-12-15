import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, LockKeyhole, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Policies",
  description:
    "Policy information for Musaafir Diaries group tour packages. Policy copy is awaiting business review.",
};

const policySections = [
  {
    id: "privacy",
    title: "Privacy & consent",
    description:
      "Details about information collected during an enquiry, how it is used, how long it is kept, and how to request deletion.",
    icon: LockKeyhole,
  },
  {
    id: "terms",
    title: "Terms of travel",
    description:
      "The terms that apply when joining a pre-planned group tour, including traveller responsibilities and itinerary changes.",
    icon: FileText,
  },
  {
    id: "cancellation",
    title: "Cancellations & refunds",
    description:
      "The cancellation process, applicable timelines, and refund rules for a confirmed group departure.",
    icon: ShieldCheck,
  },
];

export default function PoliciesPage() {
  return (
    <div className="min-h-[60vh] bg-linen py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta sm:text-[11px]">
            <span aria-hidden="true" className="h-px w-5 bg-terracotta/70" />
            The fine print
          </p>
          <h1 className="font-editorial mt-3 text-4xl font-medium leading-tight tracking-tight text-[#202629] sm:text-5xl">
            Clear information before you travel.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#59646a] sm:text-base sm:leading-8">
            We’ll publish the approved privacy, travel terms, and cancellation
            information here before group packages open for booking.
          </p>
        </div>

        <div
          role="note"
          className="mt-8 rounded-2xl border border-[#cc0000]/20 bg-[#fff8ea] p-4 text-sm leading-relaxed text-[#59646a] sm:p-5"
        >
          <strong className="font-semibold text-[#202629]">
            Draft page — policy text is not yet provided.
          </strong>{" "}
          These summaries are placeholders, not the final terms or legal
          policies. Approved wording must be added before launch.
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {policySections.map((section) => {
            const Icon = section.icon;
            return (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 rounded-2xl border border-hairline border-t-2 border-t-terracotta/50 bg-[#fcfaf5] p-5 sm:p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ffb22e]/30 text-[#0b6a8f]">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="font-editorial mt-5 text-xl font-medium text-[#202629]">
                  {section.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#59646a]">
                  {section.description}
                </p>
                <p className="mt-4 border-t border-[#202629]/10 pt-3 text-xs font-medium text-[#cc0000]">
                  Approved policy copy to be added
                </p>
              </section>
            );
          })}
        </div>

        <p className="mt-7 flex flex-wrap items-center gap-1 text-sm text-[#59646a]">
          Questions about a group departure?{" "}
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 font-semibold text-[#0b6a8f] hover:underline"
          >
            Contact us <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </p>
      </div>
    </div>
  );
}
