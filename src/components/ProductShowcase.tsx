"use client";

import { useState, type ComponentType } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Activity, ArrowRight, Baby, Check, Smartphone, Wind, type LucideIcon } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { InstagramVideoButton } from "./ui/VideoModal";
import { CareVisual, CradleVisual, OxygenVisual, PulseVisual } from "./ui/ProductVisuals";

type Product = {
  id: string;
  tab: string;
  stage: string;
  name: string;
  text: string;
  features: string[];
  icon: LucideIcon;
  Visual: ComponentType;
  /** Video of the product: an Instagram post, or a file in /public (preferred). */
  video?: { instagram: string; file?: string; slide?: number };
};

const products: Product[] = [
  {
    id: "pulse",
    tab: "Pulse",
    stage: "Pregnancy & labour",
    name: "Aurora Pulse",
    text: "A comfortable wearable belt that watches over mother and baby around the clock.",
    features: ["Tracks baby's heartbeat and contractions", "Monitors mum's vital signs", "Solar-ready for off-grid clinics"],
    icon: Activity,
    Visual: PulseVisual,
    // The video is the 2nd slide of this carousel post. Drop the mp4 in
    // /public/videos/aurora-pulse.mp4 and add `file` to play it directly.
    video: { instagram: "DaMPA8_DF-y", slide: 2 },
  },
  {
    id: "cradle",
    tab: "Cradle",
    stage: "Birth & first days",
    name: "Aurora Cradle",
    text: "Three life-saving newborn machines, combined into one affordable unit.",
    features: ["Keeps premature babies warm (incubation)", "Treats jaundice (phototherapy)", "Supports breathing (resuscitation)"],
    icon: Baby,
    Visual: CradleVisual,
    video: { instagram: "DaMOqpoDE1W" },
  },
  {
    id: "oxygen",
    tab: "ANROBS",
    stage: "Breathing support",
    name: "ANROBS & MNROBS",
    text: "Precise oxygen blending for newborns who need help to breathe.",
    features: ["Accurate FiO₂ control", "Automated or manual versions", "Fits every level of care"],
    icon: Wind,
    Visual: OxygenVisual,
  },
  {
    id: "care",
    tab: "Care app",
    stage: "Every step",
    name: "Aurora Care",
    text: "One app that connects mothers, families and care teams.",
    features: ["Real-time alerts from Aurora devices", "Guidance for every week of pregnancy", "Routes you to the nearest hospital"],
    icon: Smartphone,
    Visual: CareVisual,
  },
];

export function ProductShowcase() {
  const [activeId, setActiveId] = useState(products[0].id);
  const active = products.find((p) => p.id === activeId)!;

  return (
    <section id="products" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Our products</p>
          <h2 className="font-heading mt-4 text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
            One connected system for every birth.
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            From pregnancy to the first days of life, each device works alone or
            together.
          </p>
        </Reveal>

        {/* Tabs */}
        <Reveal delay={0.1} className="mt-12 flex justify-center">
          <div
            role="tablist"
            aria-label="Products"
            className="scrollbar-none flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-white p-1.5 card-shadow"
          >
            {products.map((p) => {
              const Icon = p.icon;
              const selected = p.id === activeId;
              return (
                <button
                  key={p.id}
                  role="tab"
                  id={`tab-${p.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${p.id}`}
                  onClick={() => setActiveId(p.id)}
                  className={`relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:px-5 ${
                    selected ? "text-white" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="tab-pill"
                      className="absolute inset-0 rounded-full bg-plum"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <Icon size={16} className="relative" />
                  <span className="relative">{p.tab}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Panel */}
        <Reveal delay={0.15} className="mt-8">
          <div className="overflow-hidden rounded-[2.25rem] border border-line bg-white card-shadow">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                role="tabpanel"
                id={`panel-${active.id}`}
                aria-labelledby={`tab-${active.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid lg:grid-cols-[0.9fr_1.1fr]"
              >
                <div className="flex flex-col justify-center p-8 sm:p-12">
                  <span className="w-fit rounded-full bg-teal-tint px-3 py-1 text-xs font-semibold text-teal">
                    {active.stage}
                  </span>
                  <h3 className="font-heading mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                    {active.name}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-ink-soft">{active.text}</p>
                  <ul className="mt-8 space-y-3.5">
                    {active.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-ink">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-plum text-white">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                    {active.video ? (
                      <InstagramVideoButton
                        postId={active.video.instagram}
                        videoFile={active.video.file}
                        slide={active.video.slide}
                        title={`${active.name} in action`}
                      />
                    ) : (
                      <a
                        href="#contact"
                        className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-plum"
                      >
                        Request a demo
                        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="relative m-3 min-h-[340px] overflow-hidden rounded-[1.75rem] bg-sand sm:min-h-[420px]">
                  <div aria-hidden className="dot-grid absolute inset-0" />
                  <div className="absolute inset-0">
                    <active.Visual />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
