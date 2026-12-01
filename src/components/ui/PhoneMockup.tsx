import Image from "next/image";
import { photos } from "@/content/photos";

/** A phone frame showing the real Aurora Care app. */
export function PhoneMockup({ priority = false }: { priority?: boolean }) {
  const screen = photos.careAppScreen;
  return (
    <div className="relative mx-auto w-[280px] sm:w-[300px]">
      <div className="rounded-[3rem] bg-ink p-2.5 float-shadow">
        <div className="relative overflow-hidden rounded-[2.4rem] bg-white">
          {/* Dynamic island + status bar */}
          <div className="relative flex h-11 items-center justify-between px-7 text-[11px] font-semibold text-ink">
            <span>9:41</span>
            <span className="absolute left-1/2 top-2.5 h-6 w-24 -translate-x-1/2 rounded-full bg-ink" />
            <span className="h-2 w-3.5 rounded-[3px] border border-ink/70" />
          </div>
          <Image
            src={screen.src}
            alt={screen.alt}
            priority={priority}
            placeholder="blur"
            sizes="300px"
            className="block h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}
