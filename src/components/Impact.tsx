import Image from "next/image";
import { photos } from "@/content/photos";
import { CountUp } from "./ui/CountUp";
import { Reveal } from "./ui/Reveal";

const stats = [
  { value: "39.5%", label: "of stillbirths are preventable with continuous monitoring" },
  { value: "8×", label: "higher stillbirth rate in Nigeria than in Western Europe" },
  { value: "13%", label: "of the world's stillbirths happen in Nigeria" },
];

export function Impact() {
  return (
    <section className="px-4 py-20 sm:py-28">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-plum-deep px-6 py-16 text-white sm:px-14 sm:py-24">
        <div aria-hidden>
          <div className="aurora-blob -left-20 -top-24 h-80 w-80 bg-plum-mid/50" />
          <div className="aurora-blob -right-16 top-10 h-72 w-72 bg-teal-bright/25" />
          <div className="aurora-blob -bottom-32 left-1/3 h-72 w-96 bg-rose/15" />
        </div>

        <div className="relative">
          <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14">
          <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-bright">
                Why it matters
              </p>
              <h2 className="font-heading mt-5 max-w-3xl text-3xl leading-[1.15] font-bold tracking-[-0.03em] sm:text-5xl">
                Every year, <CountUp value="280,000" duration={2.2} className="text-teal-bright" /> babies
                in Nigeria are lost before their first breath.
              </h2>
              <p className="mt-5 max-w-xl text-lg text-white/60">
                Most clinics can&apos;t afford the equipment that could save them.
                We&apos;re changing that.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="relative mx-auto w-full max-w-xs lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] ring-1 ring-white/15">
                <Image
                  src={photos.motherNewbornClinic.src}
                  alt={photos.motherNewbornClinic.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 360px, 80vw"
                  className="object-cover object-[60%_70%]"
                />
              </div>
              <p className="absolute -bottom-4 left-4 right-4 rounded-2xl bg-white/95 px-4 py-3 text-sm font-medium text-ink float-shadow">
                Every mother deserves a safe birth, wherever she lives.
              </p>
            </Reveal>
          </div>

          <dl className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-3">
            {stats.map((s, i) => (
              <Reveal key={s.value} delay={i * 0.08} className="bg-plum-deep/80 p-7 backdrop-blur sm:p-8">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <p className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
                    <CountUp value={s.value} />
                  </p>
                  <p className="mt-3 max-w-[15rem] text-sm leading-relaxed text-white/60">
                    {s.label}
                  </p>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
