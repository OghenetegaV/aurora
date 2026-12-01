"use client";

import { useActionState } from "react";
import { Heart, PenLine } from "lucide-react";
import { shareStory, type FormState } from "@/app/actions";
import { Field, Honeypot, inputClass } from "../forms";

const initial: FormState = { status: "idle" };

export function StoryForm({ topics }: { topics: readonly string[] }) {
  const [state, action, pending] = useActionState(shareStory, initial);
  const v = state.values ?? {};
  const e = state.errors ?? {};

  if (state.status === "success") {
    return (
      <div className="rounded-[2rem] bg-white p-8 text-center card-shadow sm:p-12" role="status">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose/20 text-[#c2416f]">
          <Heart size={28} className="fill-current" />
        </span>
        <h3 className="font-heading mt-6 text-2xl font-bold text-ink">Thank you for sharing</h3>
        <p className="mx-auto mt-3 max-w-sm leading-relaxed text-ink-soft">
          Your story is now part of our community. It may be exactly what
          another family needs to read today.
        </p>
        <a
          href="#stories"
          className="mt-8 inline-flex rounded-full bg-plum px-6 py-3 text-sm font-semibold text-white hover:bg-plum-mid"
        >
          Read the stories
        </a>
      </div>
    );
  }

  const describedBy = (key: string) => (e[key] ? `story-${key}-error` : undefined);

  return (
    <form action={action} noValidate className="relative rounded-[2rem] bg-white p-6 card-shadow sm:p-10">
      <Honeypot />
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-plum-tint text-plum">
          <PenLine size={20} />
        </span>
        <div>
          <h2 className="font-heading text-xl font-bold text-ink sm:text-2xl">Share your story</h2>
          <p className="text-sm text-ink-soft">Take your time. Every story is welcome here.</p>
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field label="Your name" hint="(a first name is fine)" htmlFor="story-name" error={e.name}>
          <input
            id="story-name"
            name="name"
            defaultValue={v.name}
            maxLength={60}
            autoComplete="given-name"
            placeholder="e.g. Funmi"
            aria-invalid={!!e.name}
            aria-describedby={describedBy("name")}
            className={inputClass}
          />
        </Field>
        <Field label="Where are you from?" hint="(optional)" htmlFor="story-location" error={e.location}>
          <input
            id="story-location"
            name="location"
            defaultValue={v.location}
            maxLength={60}
            placeholder="e.g. Ibadan"
            aria-invalid={!!e.location}
            aria-describedby={describedBy("location")}
            className={inputClass}
          />
        </Field>
      </div>

      <fieldset className="mt-6">
        <legend className="mb-3 text-sm font-semibold text-ink">What&apos;s your story about?</legend>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <label key={t} className="cursor-pointer">
              <input
                type="radio"
                name="topic"
                value={t}
                defaultChecked={v.topic === t}
                className="peer sr-only"
              />
              <span className="inline-block rounded-full border border-line bg-canvas px-4 py-2 text-sm font-medium text-ink-soft transition peer-checked:border-plum peer-checked:bg-plum peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-plum/20 hover:border-plum/30">
                {t}
              </span>
            </label>
          ))}
        </div>
        {e.topic && <p className="mt-2 text-sm text-[#b4235a]">{e.topic}</p>}
      </fieldset>

      <div className="mt-6 grid gap-5">
        <Field label="Give it a title" htmlFor="story-title" error={e.title}>
          <input
            id="story-title"
            name="title"
            defaultValue={v.title}
            maxLength={100}
            placeholder="e.g. The night my daughter arrived early"
            aria-invalid={!!e.title}
            aria-describedby={describedBy("title")}
            className={inputClass}
          />
        </Field>
        <Field label="Your story" htmlFor="story-body" error={e.body}>
          <textarea
            id="story-body"
            name="body"
            defaultValue={v.body}
            rows={7}
            maxLength={5000}
            placeholder="Tell us what happened, how you felt, and anything you'd want another family to know…"
            aria-invalid={!!e.body}
            aria-describedby={describedBy("body")}
            className={`${inputClass} resize-y`}
          />
        </Field>
      </div>

      <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
        <input
          type="checkbox"
          name="consent"
          defaultChecked={v.consent === "on"}
          className="mt-0.5 h-5 w-5 shrink-0 accent-plum"
        />
        <span>
          I&apos;m happy for my story to be shared publicly on this site. I
          haven&apos;t included anyone&apos;s private details without their
          permission.
        </span>
      </label>
      {e.consent && <p className="mt-2 text-sm text-[#b4235a]">{e.consent}</p>}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p role="status" aria-live="polite" className="text-sm text-[#b4235a]">
          {state.status === "error" && state.message}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-plum px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(61,22,131,0.6)] transition-colors hover:bg-plum-mid disabled:opacity-60"
        >
          {pending ? "Sharing…" : "Share my story"}
          <Heart size={15} />
        </button>
      </div>
    </form>
  );
}
