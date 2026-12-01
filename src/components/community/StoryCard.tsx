import { MapPin, Quote } from "lucide-react";
import type { Story } from "@/lib/community";
import { Initials, timeAgo } from "../forms";

export function StoryCard({ story }: { story: Story }) {
  const long = story.body.length > 420;
  return (
    <article className="break-inside-avoid rounded-[1.75rem] border border-line bg-white p-6 card-shadow sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-plum-tint px-3 py-1 text-xs font-semibold text-plum">
          {story.topic}
        </span>
        <Quote size={22} className="text-plum/15" />
      </div>
      <h3 className="font-heading mt-4 text-lg leading-snug font-bold text-ink">{story.title}</h3>

      {long ? (
        <details className="group mt-3">
          <summary className="cursor-pointer list-none">
            <p className="whitespace-pre-line break-words leading-relaxed text-ink-soft group-open:hidden">
              {story.body.slice(0, 380).trimEnd()}…
            </p>
            <span className="mt-2 inline-block text-sm font-semibold text-plum group-open:hidden">
              Read full story
            </span>
          </summary>
          <p className="whitespace-pre-line break-words leading-relaxed text-ink-soft">{story.body}</p>
        </details>
      ) : (
        <p className="mt-3 whitespace-pre-line break-words leading-relaxed text-ink-soft">{story.body}</p>
      )}

      <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
        <Initials name={story.name} className="h-9 w-9 text-xs" />
        <div className="min-w-0 text-sm">
          <p className="font-semibold text-ink">{story.name}</p>
          <p className="flex items-center gap-1 text-ink-mute">
            {story.location && (
              <>
                <MapPin size={12} /> {story.location} ·{" "}
              </>
            )}
            {timeAgo(story.createdAt)}
          </p>
        </div>
      </div>
    </article>
  );
}
