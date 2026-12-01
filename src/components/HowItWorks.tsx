import Image from "next/image";
import { BellRing, HeartPulse, Hospital, type LucideIcon } from "lucide-react";
import { photos } from "@/content/photos";
import { Reveal } from "./ui/Reveal";

const steps: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Monitor",
    text: "Aurora devices track mother and baby continuously, in the clinic or at home.",
    icon: HeartPulse,
  },
  {
    title: "Alert",
    text: "Care teams and families are notified the moment something changes.",
    icon: BellRing,
  },
  {
    title: "Respond",
    text: "Clear guidance and routing get mother and baby to the right care, fast.",
    icon: Hospital,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-sand py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* Photo */}
          <Reveal className="relative order-last lg:order-first">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] float-shadow sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src={photos.nurseNewbornIncubator.src}
                alt={photos.nurseNewbornIncubator.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 920px, 140vw"
                className="object-cover object-[65%_50%]"
              />
            </div>
            <div className="absolute -bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl bg-white/95 p-4 backdrop-blur float-shadow sm:left-auto sm:right-6 sm:w-72">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-tint text-teal">
                <HeartPulse size={18} />
              </span>
              <p className="text-sm font-medium leading-snug text-ink">
                Built to make every nurse&apos;s shift a little easier.
              </p>
            </div>
          </Reveal>

          {/* Steps */}
          <div>
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">How it works</p>
              <h2 className="font-heading mt-4 text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
                Help arrives before it&apos;s too late.
              </h2>
            </Reveal>

            <ol className="relative mt-10 space-y-4">
              <span
                aria-hidden
                className="absolute bottom-10 left-[2.15rem] top-10 border-l-2 border-dashed border-plum/15"
              />
              {steps.map(({ title, text, icon: Icon }, i) => (
                <li key={title}>
                  <Reveal delay={i * 0.1}>
                    <div className="relative flex gap-5 rounded-[1.75rem] bg-white p-5 card-shadow sm:p-6">
                      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-plum to-plum-mid text-white shadow-[0_10px_24px_-8px_rgba(61,22,131,0.6)]">
                        <Icon size={22} strokeWidth={1.75} />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-plum/50">Step 0{i + 1}</p>
                        <h3 className="font-heading text-lg font-bold text-ink">{title}</h3>
                        <p className="mt-1 leading-relaxed text-ink-soft">{text}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
