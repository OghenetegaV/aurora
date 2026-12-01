import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, Clock, HeartHandshake } from "lucide-react";
import { formatDate, getPost, getSortedPosts, posts } from "@/content/posts";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { Comments, CommentsSkeleton } from "@/components/blog/Comments";
import { PostCard } from "@/components/blog/PostCard";
import { PostCover } from "@/components/blog/PostCover";
import { AuroraLogo } from "@/components/AuroraLogo";
import { photos } from "@/content/photos";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const more = getSortedPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <article>
      <header className="mx-auto max-w-3xl px-6 pt-32 sm:pt-40">
        <Link
          href="/blog"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-plum"
        >
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-0.5" />
          All articles
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-sm">
          <span className="rounded-full bg-plum-tint px-3 py-1 text-xs font-semibold text-plum">
            {post.category}
          </span>
          <span className="flex items-center gap-1.5 text-ink-mute">
            <Clock size={14} /> {post.readMinutes} min read
          </span>
        </div>

        <h1 className="font-heading mt-5 text-4xl leading-[1.08] font-extrabold tracking-[-0.035em] text-ink sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-5 text-xl leading-relaxed text-ink-soft">{post.excerpt}</p>

        <div className="mt-8 flex items-center gap-3 border-y border-line py-5">
          <AuroraLogo className="h-11 w-11" />
          <div className="text-sm">
            <p className="font-semibold text-ink">{post.author}</p>
            <p className="text-ink-mute">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </p>
          </div>
        </div>
      </header>

      <div
        className="mx-auto mt-10 max-w-5xl px-4 sm:px-6"
        style={{ maxWidth: Math.min(1024, Math.round(photos[post.image].src.width / 1.4)) + 48 }}
      >
        <PostCover image={post.image} priority sizes="(min-width: 1024px) 1024px, 100vw" className="aspect-[4/3] rounded-[2rem] sm:aspect-[16/9]" />
      </div>

      <div className="mx-auto max-w-3xl px-6 py-14 sm:py-16">
        <ArticleBody blocks={post.body} />

        {post.medical && (
          <p className="mt-12 rounded-2xl border border-line bg-white p-5 text-sm leading-relaxed text-ink-mute">
            This article is for general information and isn&apos;t a substitute
            for professional medical advice. If you&apos;re worried about your
            health or your baby&apos;s, please contact a midwife, doctor or your
            nearest health facility.
          </p>
        )}

        <div className="mt-12 flex flex-col items-start gap-5 rounded-[1.75rem] bg-sand p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-center gap-4">
            <HeartHandshake size={28} strokeWidth={1.75} className="shrink-0 text-plum" />
            <p className="font-medium text-ink">Has this touched your own journey? We&apos;d love to hear about it.</p>
          </div>
          <Link
            href="/community"
            className="shrink-0 rounded-full bg-plum px-5 py-3 text-sm font-semibold text-white hover:bg-plum-mid"
          >
            Share your story
          </Link>
        </div>
      </div>

      <section id="comments" className="border-t border-line bg-canvas">
        <div className="mx-auto max-w-3xl px-6 py-14 sm:py-16">
          <Suspense fallback={<CommentsSkeleton />}>
            <Comments slug={post.slug} />
          </Suspense>
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl">Keep reading</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
