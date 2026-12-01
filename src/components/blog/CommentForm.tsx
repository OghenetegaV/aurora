"use client";

import { useActionState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { postComment, type FormState } from "@/app/actions";
import { Field, Honeypot, inputClass } from "../forms";

const initial: FormState = { status: "idle" };

export function CommentForm({ slug }: { slug: string }) {
  const [state, action, pending] = useActionState(postComment, initial);

  return (
    <form action={action} className="relative rounded-[1.75rem] border border-line bg-white p-6 card-shadow sm:p-8" noValidate>
      <input type="hidden" name="slug" value={slug} />
      <Honeypot />
      <h3 className="font-heading text-xl font-bold text-ink">Leave a comment</h3>
      <p className="mt-1 text-sm text-ink-soft">
        Share a thought, a question or some encouragement. Please be kind.
      </p>

      <div className="mt-6 grid gap-5">
        <Field label="Your name" htmlFor="comment-name" error={state.errors?.name}>
          <input
            id="comment-name"
            name="name"
            defaultValue={state.values?.name}
            autoComplete="given-name"
            placeholder="e.g. Chioma"
            maxLength={60}
            aria-invalid={!!state.errors?.name}
            aria-describedby={state.errors?.name ? "comment-name-error" : undefined}
            className={inputClass}
          />
        </Field>
        <Field label="Comment" htmlFor="comment-body" error={state.errors?.body}>
          <textarea
            id="comment-body"
            name="body"
            defaultValue={state.values?.body}
            rows={4}
            maxLength={2000}
            placeholder="What's on your mind?"
            aria-invalid={!!state.errors?.body}
            aria-describedby={state.errors?.body ? "comment-body-error" : undefined}
            className={`${inputClass} resize-y`}
          />
        </Field>
      </div>

      <div className="mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p role="status" aria-live="polite" className="text-sm">
          {state.status === "success" && (
            <span className="flex items-center gap-2 font-medium text-teal">
              <CheckCircle2 size={16} /> {state.message}
            </span>
          )}
          {state.status === "error" && state.message && (
            <span className="text-[#b4235a]">{state.message}</span>
          )}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-plum px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-plum-mid disabled:opacity-60"
        >
          {pending ? "Posting…" : "Post comment"}
          <Send size={15} />
        </button>
      </div>
    </form>
  );
}
