import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getAllDiaries } from "@/lib/queries";

export function DiariesPreview() {
  const posts = getAllDiaries();

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Musaafir Diaries"
          title="Field notes & slow travel stories"
          description="Practical route advice, packing wisdom, and quiet reflections from our captains on the road."
          actionHref="/diaries"
          actionLabel="Read all diaries"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-hairline border-t-2 border-t-terracotta/50 bg-[#fcfaf5] transition hover:border-pine/30"
            >
              <Link
                href={`/diaries#${post.slug}`}
                className="relative aspect-[16/10] overflow-hidden bg-sand"
              >
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-subtle">
                  <span className="inline-flex items-center gap-2 font-medium uppercase tracking-[0.12em] text-terracotta">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                    {post.category}
                  </span>
                  <time dateTime={post.publishedAt} className="font-mono text-[10px] uppercase tracking-wide text-ink-subtle">
                    {new Date(`${post.publishedAt}T00:00:00Z`).toLocaleDateString("en-IN", { month: "short", year: "numeric", timeZone: "UTC" })}
                  </time>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTimeMinutes} min read
                  </span>
                </div>

                <Link href={`/diaries#${post.slug}`} className="mt-2.5 block">
                  <h3 className="font-editorial text-xl font-medium leading-snug text-ink transition group-hover:text-pine">
                    {post.title}
                  </h3>
                </Link>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
                  {post.excerpt}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-hairline pt-4 text-xs">
                  <span className="text-ink-muted">
                    By <strong className="font-medium text-ink">{post.authorName}</strong>
                  </span>
                  <Link
                    href={`/diaries#${post.slug}`}
                    className="inline-flex items-center gap-1 font-medium text-pine"
                  >
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
