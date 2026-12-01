import Image from "next/image";
import { photos, type Photo } from "@/content/photos";
import trophy from "@/assets/aurora/neo-trophy.png";
import { CountUp } from "./ui/CountUp";
import { Reveal } from "./ui/Reveal";

const gallery: { photo: Photo; caption: string; className: string; sizes: string }[] = [
  {
    photo: photos.cradleDemoDignitaries,
    caption: "Demonstrating Aurora Cradle's phototherapy light",
    className: "col-span-2 row-span-2",
    sizes: "(min-width: 768px) 560px, 130vw",
  },
  {
    photo: photos.cradlePhototherapy,
    caption: "Phototherapy mode",
    className: "row-span-2",
    sizes: "(min-width: 768px) 280px, 50vw",
  },
  {
    photo: photos.cradleResuscitationDemo,
    caption: "Resuscitation training",
    className: "",
    sizes: "(min-width: 768px) 320px, 65vw",
  },
  {
    photo: photos.teamCradleDemo,
    caption: "Our team at work",
    className: "",
    sizes: "(min-width: 768px) 280px, 50vw",
  },
];

export function InAction() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Aurora in action</p>
          <h2 className="font-heading mt-4 text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
            Built, tested and recognised.
          </h2>
        </Reveal>

        {/* Award */}
        <Reveal delay={0.05} className="mt-12">
          <div
            id="recognition"
            className="relative grid scroll-mt-28 overflow-hidden rounded-[2.25rem] bg-plum-deep text-white lg:grid-cols-[1.15fr_0.85fr]"
          >
            <div aria-hidden className="aurora-blob -right-16 -top-16 h-72 w-72 bg-[#f6c453]/20" />
            <div aria-hidden className="aurora-blob -bottom-20 right-1/4 h-64 w-64 bg-plum-mid/50" />

            <div className="relative flex items-center p-3 sm:p-4">
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[1.6rem]">
                <Image
                  src={photos.neoAward.src}
                  alt={photos.neoAward.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="object-cover"
                />
              </div>

              {/* Desktop: pitch photo overlaps the award photo */}
              <PitchInset className="absolute bottom-6 -right-3 hidden w-[44%] max-w-[230px] rotate-[2deg] lg:block" />
            </div>

            <div className="relative flex flex-col justify-center p-8 sm:p-12">
              <div className="flex items-start justify-between gap-6">
                <div className="relative shrink-0">
                  <div aria-hidden className="aurora-blob left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 bg-[#f6c453]/35" />
                  <Image
                    src={trophy}
                    alt="Aurora Birth's 2nd place trophy from the Nigeria Engineering Olympiad 2026"
                    sizes="80px"
                    className="relative h-32 w-auto drop-shadow-[0_12px_18px_rgba(0,0,0,0.45)] sm:h-36"
                  />
                </div>
                {/* Mobile & tablet: pitch photo sits beside the trophy */}
                <PitchInset className="relative mt-4 w-[62%] max-w-[260px] rotate-[2deg] lg:hidden" />
              </div>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-[#f6c453]">
                First Runner-Up
              </p>
              <h3 className="font-heading mt-2 text-2xl leading-tight font-bold sm:text-3xl">
                Nigerian Engineering Olympiad
              </h3>
              <p className="mt-3 leading-relaxed text-white/65">
                Aurora Birth was named first runner-up for building life-saving
                maternal and newborn technology in Nigeria.
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10">
                <div className="bg-plum-deep/70 p-5">
                  <dt className="sr-only">Start-up grant</dt>
                  <dd>
                    <CountUp value="₦30M" className="font-heading block text-3xl font-extrabold sm:text-4xl" />
                    <span className="mt-1 block text-sm text-white/60">start-up grant</span>
                  </dd>
                </div>
                <div className="bg-plum-deep/70 p-5">
                  <dt className="sr-only">Institutional award</dt>
                  <dd>
                    <CountUp value="₦75M" className="font-heading block text-3xl font-extrabold sm:text-4xl" />
                    <span className="mt-1 block text-sm text-white/60">in equipment for our Faculty of Engineering</span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>

        {/* Gallery */}
        <div className="mt-5 grid auto-rows-[160px] grid-cols-2 gap-5 sm:auto-rows-[220px] md:grid-cols-4">
          {gallery.map(({ photo, caption, className, sizes }, i) => (
            <Reveal key={caption} delay={i * 0.06} className={`group relative overflow-hidden rounded-[1.75rem] bg-sand ${className}`}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                placeholder="blur"
                sizes={sizes}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                style={{ objectPosition: photo.focus }}
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-plum-deep/70 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 text-sm font-semibold text-white">{caption}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PitchInset({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <div className="relative aspect-[443/331] overflow-hidden rounded-2xl ring-4 ring-plum-deep shadow-[0_20px_40px_-12px_rgba(0,0,0,0.6)]">
        <Image
          src={photos.neoPitch.src}
          alt={photos.neoPitch.alt}
          fill
          placeholder="blur"
          sizes="260px"
          className="object-cover"
        />
      </div>
      <figcaption className="absolute -top-3 left-3 rounded-full bg-[#f6c453] px-3 py-1 text-[11px] font-bold text-plum-deep shadow">
        Pitching at the final
      </figcaption>
    </figure>
  );
}
