"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Check, Navigation } from "lucide-react";
import { photos } from "@/content/photos";
import { PhoneMockup } from "./ui/PhoneMockup";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
      <div aria-hidden className="dot-grid absolute inset-0 -z-10" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div className="text-center lg:text-left">
          <motion.p
            {...fadeUp(0)}
            className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft lg:justify-start"
          >
            <span aria-hidden className="flex h-3.5 overflow-hidden rounded-[3px] ring-1 ring-ink/10">
              <span className="w-[5px] bg-[#008751]" />
              <span className="w-[5px] bg-white" />
              <span className="w-[5px] bg-[#008751]" />
            </span>
            Designed &amp; made in Nigeria
          </motion.p>

          <motion.h1
            {...fadeUp(0.08)}
            className="font-heading mt-6 text-[2.75rem] leading-[1.02] font-extrabold tracking-[-0.04em] text-ink sm:text-6xl lg:text-[4.6rem]"
          >
            Safer births, from the first kick to the{" "}
            <span className="text-gradient">first breath.</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-ink-soft lg:mx-0"
          >
            Smart devices and a companion app that help hospitals and families
            keep mothers and newborns safe.
          </motion.p>

          <motion.div
            {...fadeUp(0.24)}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <a
              href="#products"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-plum px-7 py-4 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(61,22,131,0.6)] transition-all hover:-translate-y-0.5 hover:bg-plum-mid sm:w-auto"
            >
              Explore products
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center rounded-full border border-ink/12 bg-white px-7 py-4 text-sm font-semibold text-ink transition-colors hover:border-ink/25 sm:w-auto"
            >
              Talk to our team
            </a>
          </motion.div>

          <motion.ul
            {...fadeUp(0.32)}
            className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-ink-soft lg:justify-start"
          >
            {["Built with clinicians", "Solar-ready", "Locally serviced"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-teal-tint text-teal">
                  <Check size={11} strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Visual: real photo + product UI */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease }}
          className="relative mx-auto w-full max-w-[500px] pb-10 sm:pb-6"
        >
          <div aria-hidden className="absolute inset-0 -z-10">
            <div className="aurora-blob animate-drift left-[4%] top-[6%] h-64 w-64 bg-plum-mid/30" />
            <div className="aurora-blob animate-drift right-[0%] top-[40%] h-60 w-60 bg-teal-bright/35 [animation-delay:-6s]" />
            <div className="aurora-blob bottom-[0%] left-[10%] h-52 w-52 bg-rose/40" />
          </div>

          <div className="relative ml-auto aspect-[4/5] w-[86%] overflow-hidden sm:w-[82%] rounded-[2.5rem] float-shadow">
            <Image
              src={photos.motherLaughingBaby.src}
              alt={photos.motherLaughingBaby.alt}
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 410px, 82vw"
              className="object-cover object-[62%_30%] sm:object-[50%_30%]"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-plum-deep/30 via-transparent to-transparent" />
          </div>

          {/* App mock-up overlapping the photo */}
          <div className="absolute bottom-0 left-0 w-[150px] sm:w-[210px]">
            <div className="origin-bottom-left scale-50 sm:scale-[0.7]" style={{ width: 300 }}>
              <PhoneMockup priority />
            </div>
          </div>

          {/* Floating card */}
          <div className="animate-bob absolute right-0 top-8 rounded-2xl bg-white/95 p-3 pr-4 backdrop-blur float-shadow sm:-right-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-tint text-teal">
                <Navigation size={16} />
              </span>
              <div>
                <p className="text-[11px] text-ink-mute">Nearest hospital</p>
                <p className="text-sm font-semibold text-ink">4 min away</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
