import Image from "next/image";
import { photos, type Photo } from "@/content/photos";
import type { PhotoKey } from "@/content/posts";

export function PostCover({
  image,
  className = "",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
}: {
  image: PhotoKey;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const photo: Photo = photos[image];
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        placeholder="blur"
        priority={priority}
        style={{ objectPosition: photo.focus }}
        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-plum-deep/25 via-transparent to-transparent" />
    </div>
  );
}
