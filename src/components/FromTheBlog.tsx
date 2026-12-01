import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { photos } from "@/content/photos";
import { getSortedPosts } from "@/content/posts";
import { PostCard } from "./blog/PostCard";
import { Reveal } from "./ui/Reveal";

export function FromTheBlog() {
  const latest = getSortedPosts().slice(0, 3);

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">From the blog</p>
            <h2 className="font-heading mt-4 text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
              Guides, news and stories.
            </h2>
          </div>
          <Link
            href="/blog"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-ink/12 bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink/25"
          >
            View all articles
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {latest.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08} className="h-full">
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-5">
          <div className="flex flex-col items-start gap-6 rounded-[1.75rem] bg-sand p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div className="flex items-center gap-5">
              <div className="flex shrink-0 -space-x-4">
                {[photos.motherLiftingBaby, photos.familyCelebratingNewborn, photos.pregnantWomanSmiling].map((p) => (
                  <span key={p.alt} className="relative h-14 w-14 overflow-hidden rounded-full ring-4 ring-sand">
                    <Image src={p.src} alt="" fill sizes="96px" className="object-cover" />
                  </span>
                ))}
              </div>
              <div>
                <p className="font-heading text-xl font-bold text-ink">Every birth has a story.</p>
                <p className="mt-1 text-ink-soft">Share yours and encourage another family.</p>
              </div>
            </div>
            <Link
              href="/community"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-plum px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-plum-mid"
            >
              Visit the community
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
