import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { photos } from "@/content/photos";
import { connection } from "next/server";
import { HandHeart, MessageCircleHeart, ShieldCheck, Sparkles } from "lucide-react";
import { getStories, storyTopics } from "@/lib/community";
import { StoryCard } from "@/components/community/StoryCard";
import { StoryForm } from "@/components/community/StoryForm";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Real stories from mothers, families and health workers. Share your own birth story with the Aurora Birth community.",
};

const promises = [
  { icon: HandHeart, title: "Be kind", text: "Every journey is different. Listen without judging." },
  { icon: ShieldCheck, title: "Protect privacy", text: "Only share what's yours to share." },
  { icon: Sparkles, title: "Not medical advice", text: "If you're worried, speak to a health professional." },
];

export default function CommunityPage() {
  return (
    <div className="relative">
      <div aria-hidden className="dot-grid absolute inset-x-0 top-0 -z-10 h-[560px]" />

      {/* Intro */}
      <section className="relative mx-auto max-w-6xl overflow-hidden px-6 pt-32 sm:pt-40">
        <div aria-hidden className="absolute right-0 top-24 -z-10 hidden lg:block">
          <div className="aurora-blob animate-drift right-10 top-0 h-72 w-72 bg-rose/40" />
          <div className="aurora-blob right-40 top-28 h-64 w-64 bg-teal-bright/30" />
        </div>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Community</p>
          <h1 className="font-heading mt-4 text-4xl leading-[1.05] font-extrabold tracking-[-0.04em] text-ink sm:text-6xl">
            Every birth has a story. <span className="text-gradient">We&apos;d love to hear yours.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
            Whether it was joyful, frightening or a bit of both, your experience
            can comfort and encourage another family. This is a safe, warm space
            for mothers, fathers, families and health workers.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mx-auto mt-14 grid max-w-5xl grid-cols-3 items-center gap-3 sm:gap-5">
          {[
            { p: photos.familyCelebratingNewborn, cls: "aspect-[4/5] translate-y-6 rotate-[-2deg]", pos: "object-[30%_50%]" },
            { p: photos.motherLiftingBaby, cls: "aspect-[4/5] z-10 scale-105", pos: "object-[50%_25%]" },
            { p: photos.pregnantWomanSmiling, cls: "aspect-[4/5] translate-y-6 rotate-[2deg]", pos: "object-[50%_40%]" },
          ].map(({ p, cls, pos }) => (
            <div key={p.alt} className={`relative overflow-hidden rounded-[1.5rem] ring-4 ring-white float-shadow sm:rounded-[2rem] ${cls}`}>
              <Image src={p.src} alt={p.alt} fill placeholder="blur" sizes="(min-width: 1024px) 320px, 33vw" className={`object-cover ${pos}`} />
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-20 grid max-w-4xl gap-3 sm:grid-cols-3">
          {promises.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-3 rounded-3xl border border-line bg-white/80 p-5 backdrop-blur">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-tint text-teal">
                <Icon size={18} />
              </span>
              <div>
                <p className="font-semibold text-ink">{title}</p>
                <p className="mt-0.5 text-sm leading-snug text-ink-soft">{text}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Form */}
      <section id="share" className="px-4 py-16 sm:py-20">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-sand px-4 py-10 sm:px-10 sm:py-14 lg:px-16">
          <div aria-hidden className="aurora-blob -right-24 -top-24 h-80 w-80 bg-plum-mid/15" />
          <div className="relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div className="px-2 lg:pt-6">
              <h2 className="font-heading text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
                Your words could be someone&apos;s comfort today.
              </h2>
              <p className="mt-4 leading-relaxed text-ink-soft">
                There&apos;s no right or wrong way to tell it. Write as much or
                as little as you like. You only need a first name or a nickname.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-ink-soft">
                {["Your first pregnancy, or your fifth", "A birth that went to plan, or didn't", "The early days with your newborn", "Your work as a midwife, nurse or doctor"].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-plum" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <StoryForm topics={storyTopics} />
          </div>
        </div>
      </section>

      {/* Stories */}
      <section id="stories" className="mx-auto max-w-6xl px-6 pb-20 sm:pb-28">
        <h2 className="font-heading text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
          Stories from our community
        </h2>
        <Suspense fallback={<StoriesSkeleton />}>
          <StoryWall />
        </Suspense>
      </section>
    </div>
  );
}

async function StoryWall() {
  await connection();
  const stories = await getStories();

  if (stories.length === 0) {
    return (
      <div className="mt-8 flex flex-col items-center rounded-[2rem] border border-dashed border-plum/20 bg-white px-6 py-16 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-plum-tint text-plum">
          <MessageCircleHeart size={26} />
        </span>
        <p className="font-heading mt-5 text-xl font-bold text-ink">Be the first to share</p>
        <p className="mt-2 max-w-sm text-ink-soft">
          Our community is just getting started. Your story could be the one
          that opens the door for others.
        </p>
        <a href="#share" className="mt-6 rounded-full bg-plum px-6 py-3 text-sm font-semibold text-white hover:bg-plum-mid">
          Share your story
        </a>
      </div>
    );
  }

  return (
    <>
      <p className="mt-2 text-ink-soft">
        {stories.length} {stories.length === 1 ? "story" : "stories"} shared so far. Thank you.
      </p>
      <div className="mt-8 gap-5 space-y-5 sm:columns-2 lg:columns-3">
        {stories.map((s) => (
          <StoryCard key={s.id} story={s} />
        ))}
      </div>
    </>
  );
}

function StoriesSkeleton() {
  return (
    <div className="mt-8 grid animate-pulse gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-64 rounded-[1.75rem] bg-sand" />
      ))}
    </div>
  );
}
