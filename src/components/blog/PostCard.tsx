import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { formatDate, type Post } from "@/content/posts";
import { PostCover } from "./PostCover";

export function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:card-shadow"
    >
      <PostCover image={post.image} className="aspect-[16/10]" />
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center gap-3 text-xs">
          <span className="rounded-full bg-plum-tint px-2.5 py-1 font-semibold text-plum">
            {post.category}
          </span>
          <span className="flex items-center gap-1 text-ink-mute">
            <Clock size={12} /> {post.readMinutes} min read
          </span>
        </div>
        <h3 className="font-heading mt-4 text-xl leading-snug font-bold tracking-tight text-ink">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-3 leading-relaxed text-ink-soft">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-6 text-sm">
          <span className="text-ink-mute">{formatDate(post.date)}</span>
          <span className="flex items-center gap-1 font-semibold text-plum">
            Read
            <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
