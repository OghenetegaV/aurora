import Image from "next/image";
import { Info } from "lucide-react";
import { photos, type Photo } from "@/content/photos";
import type { Block } from "@/content/posts";

export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-6 text-[17px] leading-[1.8] text-ink-soft sm:text-lg">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return <p key={i}>{b.text}</p>;
          case "h2":
            return (
              <h2 key={i} className="font-heading !mt-12 text-2xl font-bold tracking-tight text-ink sm:text-[1.7rem]">
                {b.text}
              </h2>
            );
          case "list":
            return (
              <ul key={i} className="space-y-3">
                {b.items.map((item) => (
                  <li key={item} className="flex gap-3.5">
                    <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          case "quote":
            return (
              <blockquote
                key={i}
                className="font-heading !my-10 border-l-4 border-plum pl-6 text-2xl leading-snug font-bold tracking-tight text-plum sm:text-[1.7rem]"
              >
                &ldquo;{b.text}&rdquo;
              </blockquote>
            );
          case "image": {
            const photo: Photo = photos[b.photo];
            const portrait = photo.src.height > photo.src.width;
            return (
              <figure key={i} className="!my-10">
                <div
                  className={`relative mx-auto overflow-hidden rounded-[1.75rem] bg-sand ${
                    portrait ? "aspect-[4/5]" : "aspect-[16/10]"
                  }`}
                  style={{ maxWidth: Math.min(portrait ? 448 : 720, Math.round(photo.src.width / 1.6)) }}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 768px) 720px, 100vw"
                    className="object-cover"
                    style={{ objectPosition: photo.focus }}
                  />
                </div>
                <figcaption className="mt-3 text-center text-sm text-ink-mute">{b.caption}</figcaption>
              </figure>
            );
          }
          case "callout":
            return (
              <aside key={i} className="flex gap-4 rounded-3xl bg-teal-tint/70 p-6 text-base leading-relaxed">
                <Info size={20} className="mt-0.5 shrink-0 text-teal" />
                <div>
                  <p className="font-semibold text-ink">{b.title}</p>
                  <p className="mt-1 text-ink-soft">{b.text}</p>
                </div>
              </aside>
            );
        }
      })}
    </div>
  );
}
