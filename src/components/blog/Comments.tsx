import { connection } from "next/server";
import { MessageCircleHeart } from "lucide-react";
import { getComments } from "@/lib/community";
import { Initials, timeAgo } from "../forms";
import { CommentForm } from "./CommentForm";

export async function Comments({ slug }: { slug: string }) {
  await connection();
  const comments = await getComments(slug);

  return (
    <div>
      <div className="flex items-center gap-3">
        <h2 className="font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Join the conversation
        </h2>
        {comments.length > 0 && (
          <span className="rounded-full bg-plum-tint px-3 py-1 text-sm font-semibold text-plum">
            {comments.length}
          </span>
        )}
      </div>

      {comments.length === 0 ? (
        <div className="mt-6 flex items-center gap-4 rounded-3xl bg-sand p-6">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-plum">
            <MessageCircleHeart size={20} />
          </span>
          <p className="text-ink-soft">
            No comments yet. We&apos;d love for you to be the first!
          </p>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {comments.map((c) => (
            <li key={c.id} className="flex gap-4 rounded-3xl bg-white p-5 ring-1 ring-line sm:p-6">
              <Initials name={c.name} className="h-10 w-10 text-sm" />
              <div className="min-w-0">
                <p className="text-sm">
                  <span className="font-semibold text-ink">{c.name}</span>
                  <span className="text-ink-mute"> · {timeAgo(c.createdAt)}</span>
                </p>
                <p className="mt-1.5 whitespace-pre-line break-words leading-relaxed text-ink-soft">
                  {c.body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-8">
        <CommentForm slug={slug} />
      </div>
    </div>
  );
}

export function CommentsSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-8 w-64 rounded-full bg-sand" />
      <div className="mt-8 h-24 rounded-3xl bg-sand" />
      <div className="mt-8 h-72 rounded-[1.75rem] bg-sand" />
    </div>
  );
}
