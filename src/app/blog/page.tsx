import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { categories, formatDate, getSortedPosts } from "@/content/posts";
import { PostCard } from "@/components/blog/PostCard";
import { PostCover } from "@/components/blog/PostCover";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Friendly guides on pregnancy, birth and newborn care, plus news and stories from the Aurora Birth team.",
};

export default function BlogPage() {
  const [featured, ...rest] = getSortedPosts();

  return (
    <div className="relative">
      <div aria-hidden className="dot-grid absolute inset-x-0 top-0 -z-10 h-[520px]" />

      <section className="mx-auto max-w-6xl px-6 pt-32 sm:pt-40">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">The Aurora Birth blog</p>
          <h1 className="font-heading mt-4 text-4xl leading-[1.05] font-extrabold tracking-[-0.04em] text-ink sm:text-6xl">
            Pull up a chair. <span className="text-gradient">You&apos;re among friends.</span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Warm, practical guides for pregnancy, birth and life with a newborn,
            plus news from our team. Grab a cup of tea and stay a while.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <span key={c} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink-soft">
              {c}
            </span>
          ))}
        </Reveal>

        {/* Featured */}
        <Reveal delay={0.12} className="mt-12">
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid overflow-hidden rounded-[2rem] border border-line bg-white transition-all duration-300 hover:card-shadow lg:grid-cols-[1.1fr_0.9fr]"
          >
            <PostCover image={featured.image} priority sizes="(min-width: 1024px) 55vw, 100vw" className="min-h-[280px] lg:min-h-[420px]" />
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="rounded-full bg-teal-tint px-2.5 py-1 font-semibold text-teal">Latest</span>
                <span className="rounded-full bg-plum-tint px-2.5 py-1 font-semibold text-plum">{featured.category}</span>
                <span className="flex items-center gap-1 text-ink-mute">
                  <Clock size={12} /> {featured.readMinutes} min read
                </span>
              </div>
              <h2 className="font-heading mt-5 text-2xl leading-tight font-bold tracking-tight text-ink sm:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-4 leading-relaxed text-ink-soft">{featured.excerpt}</p>
              <div className="mt-8 flex items-center justify-between text-sm">
                <span className="text-ink-mute">{formatDate(featured.date)}</span>
                <span className="flex items-center gap-1.5 font-semibold text-plum">
                  Read article
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <h2 className="font-heading text-2xl font-bold tracking-tight text-ink">More to read</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {rest.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 2) * 0.08} className="h-full">
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-4 pb-20 sm:pb-28">
        <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-plum-deep px-6 py-16 text-center text-white sm:px-14 sm:py-20">
          <div aria-hidden>
            <div className="aurora-blob -left-16 -top-10 h-72 w-72 bg-plum-mid/60" />
            <div className="aurora-blob -bottom-16 -right-10 h-72 w-72 bg-teal-bright/30" />
          </div>
          <div className="relative">
            <h2 className="font-heading mx-auto max-w-xl text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
              Got a story of your own?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-lg text-white/65">
              Our community is a safe, kind place to share your experience.
            </p>
            <Link
              href="/community"
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-plum transition-all hover:-translate-y-0.5 hover:bg-teal-tint"
            >
              Share your story
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
