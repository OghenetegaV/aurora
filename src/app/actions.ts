"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { getPost } from "@/content/posts";
import { addComment, addStory, storyTopics, type StoryTopic } from "@/lib/community";

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Record<string, string>;
  /** Echoed back so fields keep their text after React resets the form. */
  values?: Record<string, string>;
};

// Shown when storage can't be written (e.g. on a read-only serverless host
// before a database is connected), instead of an error page.
const UNAVAILABLE =
  "Sorry, we can't save posts right now. Please try again later or email us at contact@aurorabirth.com.";

// ---- Light abuse protection: per-IP rate limit + honeypot field ----
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

async function rateLimited() {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function text(formData: FormData, key: string) {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim() : "";
}

export async function postComment(_prev: FormState, formData: FormData): Promise<FormState> {
  // Bots fill hidden fields; quietly pretend it worked.
  if (text(formData, "website")) return { status: "success", message: "Thank you!" };

  const slug = text(formData, "slug");
  const name = text(formData, "name");
  const body = text(formData, "body");

  const values = { name, body };
  if (!getPost(slug)) return { status: "error", message: "We couldn't find that article.", values };

  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 60) errors.name = "Please add your name (2–60 characters).";
  if (body.length < 2) errors.body = "Your comment is empty.";
  else if (body.length > 2000) errors.body = "Please keep comments under 2,000 characters.";
  if (Object.keys(errors).length) return { status: "error", errors, values };

  if (await rateLimited()) {
    return { status: "error", message: "You've posted a few times in a row. Please try again in a little while.", values };
  }

  try {
    await addComment({ postSlug: slug, name, body });
  } catch (err) {
    console.error("Could not save comment", err);
    return { status: "error", message: UNAVAILABLE, values };
  }
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/blog");
  return { status: "success", message: "Thank you for joining the conversation!", values: { name } };
}

export async function shareStory(_prev: FormState, formData: FormData): Promise<FormState> {
  if (text(formData, "website")) return { status: "success", message: "Thank you!" };

  const name = text(formData, "name");
  const location = text(formData, "location");
  const title = text(formData, "title");
  const body = text(formData, "body");
  const topic = text(formData, "topic") as StoryTopic;
  const consent = formData.get("consent") === "on";
  const values = { name, location, title, body, topic, consent: consent ? "on" : "" };

  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 60) errors.name = "Please add a name (a first name or nickname is fine).";
  if (location.length > 60) errors.location = "Please keep this under 60 characters.";
  if (!storyTopics.includes(topic)) errors.topic = "Please choose what your story is about.";
  if (title.length < 4 || title.length > 100) errors.title = "Please add a title (4–100 characters).";
  if (body.length < 40) errors.body = "Tell us a little more (at least 40 characters).";
  else if (body.length > 5000) errors.body = "Please keep stories under 5,000 characters.";
  if (!consent) errors.consent = "Please confirm you're happy for your story to be shared.";
  if (Object.keys(errors).length) return { status: "error", errors, values };

  if (await rateLimited()) {
    return { status: "error", message: "You've shared a few times in a row. Please try again in a little while.", values };
  }

  try {
    await addStory({ name, location: location || undefined, topic, title, body });
  } catch (err) {
    console.error("Could not save story", err);
    return { status: "error", message: UNAVAILABLE, values };
  }
  revalidatePath("/community");
  revalidatePath("/");
  return { status: "success", message: "Thank you for sharing your story with us." };
}
