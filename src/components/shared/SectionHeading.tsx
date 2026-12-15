import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  actionHref,
  actionLabel,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={`flex flex-col gap-4 ${
        centered
          ? "mx-auto max-w-2xl items-center text-center"
          : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={centered ? "" : "max-w-2xl"}>
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
          <span aria-hidden="true" className="h-px w-5 bg-terracotta/70" />
          {eyebrow}
        </p>
        <h2 className="font-editorial mt-2 text-3xl font-medium leading-[1.15] text-ink sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            {description}
          </p>
        )}
      </div>

      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-hairline bg-ivory px-4 py-2 text-xs font-medium text-ink transition hover:border-pine/40 hover:bg-mist/50 md:self-auto"
        >
          {actionLabel}
          <ArrowRight className="h-3.5 w-3.5 text-pine transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
